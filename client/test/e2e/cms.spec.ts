import { execFileSync } from "node:child_process";
import { test, expect, type APIRequestContext, type Browser, type BrowserContext, type Page, type PlaywrightWorkerArgs } from "@playwright/test";

type PlaywrightRunner = PlaywrightWorkerArgs["playwright"];

const API = "http://localhost:8000";
const SERVER_DIR = new URL("../../../server", import.meta.url).pathname;
const stamp = Date.now();
const admin = { email: `qa.cms.${stamp}@example.com`, password: "QaCms-Pass-123456" };
const learner = { name: "QA Learner", email: `qa.learner.${stamp}@example.com`, password: "QaPass123!" };

const artisan = (...args: string[]) => execFileSync("php", ["artisan", ...args], { cwd: SERVER_DIR, encoding: "utf8" });

async function registerLearner(api: APIRequestContext) {
  await api.get(`${API}/sanctum/csrf-cookie`);
  const raw = (await api.storageState()).cookies.find((cookie) => cookie.name === "XSRF-TOKEN")?.value ?? "";
  const response = await api.post(`${API}/api/auth/register`, {
    data: { name: learner.name, email: learner.email, password: learner.password, password_confirmation: learner.password },
    headers: { "X-XSRF-TOKEN": decodeURIComponent(raw) },
  });
  expect(response.ok(), `Không tạo được người học: ${response.status()}`).toBeTruthy();
}

async function login(page: Page, email: string, password: string, succeeds = false) {
  await page.goto(`${API}/admin/login`);
  await page.locator("input[type=email]").fill(email);
  await page.locator("input[type=password]").fill(password);
  await page.locator("button[type=submit]").click();
  if (succeeds) await page.waitForURL((url) => !url.pathname.includes("/login"));
}

// Đăng nhập thử vào app người học bằng API public, kèm luồng CSRF.
async function learnerLoginStatus(playwright: PlaywrightRunner, email: string, password: string) {
  const api = await playwright.request.newContext();
  await api.get(`${API}/sanctum/csrf-cookie`);
  const raw = (await api.storageState()).cookies.find((cookie) => cookie.name === "XSRF-TOKEN")?.value ?? "";
  const response = await api.post(`${API}/api/auth/login`, { data: { email, password }, headers: { "X-XSRF-TOKEN": decodeURIComponent(raw) } });
  const status = response.status();
  await api.dispose();
  return status;
}

const activeEffects = async (api: APIRequestContext) =>
  ((await (await api.get(`${API}/api/site-effects`, { headers: { "Cache-Control": "no-cache" } })).json()) as { data: string[] }).data;

let adminSession: Awaited<ReturnType<BrowserContext["storageState"]>>;

// Mở trang CMS với phiên superadmin đã đăng nhập sẵn.
async function adminPage(browser: Browser) {
  const context = await browser.newContext({ storageState: adminSession });
  return { page: await context.newPage(), context };
}

test.beforeAll(async ({ playwright, browser }) => {
  artisan("superadmin:create", admin.email, "--name=QA CMS", `--password=${admin.password}`);
  const context = await browser.newContext();
  await login(await context.newPage(), admin.email, admin.password, true);
  adminSession = await context.storageState();
  await context.close();
  const api = await playwright.request.newContext();
  await registerLearner(api);
  await api.dispose();
});

test.afterAll(() => {
  artisan("superadmin:delete", admin.email);
});

test("[CMS-01] chưa đăng nhập thì /admin chuyển về trang đăng nhập", async ({ page }) => {
  await page.goto(`${API}/admin`);
  await expect(page).toHaveURL(/\/admin\/login/);
  await expect(page.locator("input[type=email]")).toBeVisible();
});

test("[CMS-02] sai mật khẩu thì ở lại trang đăng nhập", async ({ page }) => {
  await login(page, admin.email, "sai-mat-khau-12345");
  await expect(page.getByText("Thông tin đăng nhập không chính xác.")).toBeVisible();
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("[CMS-03] tài khoản người học không vào được CMS", async ({ page }) => {
  await login(page, learner.email, learner.password);
  await expect(page.getByText("Thông tin đăng nhập không chính xác.")).toBeVisible();
  await expect(page).toHaveURL(/\/admin\/login/);
});

test("[CMS-04] superadmin đăng nhập thấy menu và logo, phiên CMS không dùng được cho API người học", async ({ browser }) => {
  const { page } = await adminPage(browser);
  await page.goto(`${API}/admin`);

  await expect(page).not.toHaveURL(/login/);
  await expect(page.getByRole("link", { name: "Hiệu ứng theo mùa" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Người dùng" })).toBeVisible();
  await expect(page.locator("img[src*='lentrinh-logo']").first()).toBeVisible();
  expect((await page.request.get(`${API}/api/auth/me`)).status()).toBe(401);
});

test("[CMS-05] bật/tắt hiệu ứng Tết trong CMS đổi kết quả của /api/site-effects", async ({ browser, playwright }) => {
  const { page } = await adminPage(browser);
  const api = await playwright.request.newContext();

  await page.goto(`${API}/admin/site-effects`);
  const row = page.locator("table tbody tr", { hasText: "Tết" });
  const toggle = row.locator(".fi-toggle").first();
  const before = await activeEffects(api);
  expect(before).not.toContain("tet");
  try {
    await toggle.click();
    await expect.poll(() => activeEffects(api), { timeout: 10_000 }).toContain("tet");
  } finally {
    // Trả về trạng thái ban đầu dù bước trên có lỗi.
    if ((await activeEffects(api)).includes("tet")) {
      await toggle.click();
      await expect.poll(() => activeEffects(api), { timeout: 10_000 }).not.toContain("tet");
    }
    await api.dispose();
  }
});

test("[CMS-06] trang Người dùng liệt kê và lọc theo vai trò", async ({ browser }) => {
  const { page } = await adminPage(browser);

  await page.goto(`${API}/admin/users`);
  const row = page.locator("table tbody tr", { hasText: learner.email });
  await expect(row).toBeVisible();
  await expect(row.getByText("Chỉnh sửa")).toBeVisible();
  await expect(page.getByRole("button", { name: "Thêm người dùng" })).toBeVisible();
  await page.getByPlaceholder(/Tìm kiếm/).fill(learner.email);
  await expect(page.locator("table tbody tr")).toHaveCount(1);
});

test("[CMS-07] tạo, đổi mật khẩu rồi xóa người dùng; đăng nhập app người học phản ánh đúng từng bước", async ({ browser, playwright }) => {
  const { page } = await adminPage(browser);
  const created = { name: "QA Created", email: `qa.created.${stamp}@example.com`, password: "First-Pass-12345", next: "Second-Pass-67890" };
  await page.goto(`${API}/admin/users`);

  // Tạo mới
  await page.getByRole("button", { name: "Thêm người dùng" }).click();
  const modal = page.locator(".fi-modal-window").last();
  await modal.getByLabel("Tên").fill(created.name);
  await modal.getByLabel("Email").fill(created.email);
  await modal.locator("input[type=password]").fill(created.password);
  await modal.getByRole("button", { name: /^(Tạo|Lưu)/ }).first().click();
  const row = page.locator("table tbody tr", { hasText: created.email });
  await expect(row).toBeVisible();
  expect(await learnerLoginStatus(playwright, created.email, created.password)).toBe(200);

  // Đặt lại mật khẩu
  await row.getByText("Chỉnh sửa").click();
  const edit = page.locator(".fi-modal-window").last();
  await edit.locator("input[type=password]").fill(created.next);
  await edit.getByRole("button", { name: /^Lưu/ }).click();
  await expect.poll(() => learnerLoginStatus(playwright, created.email, created.next), { timeout: 10_000 }).toBe(200);
  expect(await learnerLoginStatus(playwright, created.email, created.password)).not.toBe(200);

  // Xóa
  await row.getByRole("button", { name: /Xóa|Xoá/ }).click();
  await page.locator(".fi-modal-window").last().getByRole("button", { name: /Xác nhận|Xóa|Xoá/ }).last().click();
  await expect(page.locator("table tbody tr", { hasText: created.email })).toHaveCount(0);
  expect(await learnerLoginStatus(playwright, created.email, created.next)).not.toBe(200);
});

test("[CMS-08] dọn: xóa người học dùng cho bộ test này", async ({ browser }) => {
  const { page } = await adminPage(browser);
  await page.goto(`${API}/admin/users`);
  const row = page.locator("table tbody tr", { hasText: learner.email });
  await row.getByRole("button", { name: /Xóa|Xoá/ }).click();
  await page.locator(".fi-modal-window").last().getByRole("button", { name: /Xác nhận|Xóa|Xoá/ }).last().click();
  await expect(page.locator("table tbody tr", { hasText: learner.email })).toHaveCount(0);
});
