"use client";

import useSWR from "swr";
import { getAccount, type Account } from "./account";
import "./session-cache";

/** Tài khoản đang đăng nhập: undefined khi đang tải, null khi là khách. Dùng chung cache giữa các component. */
export function useAccount() {
  const { data, error, mutate } = useSWR<Account | null>("account", () => getAccount(), {
    revalidateOnFocus: false,
    shouldRetryOnError: false,
  });
  return {
    account: data === undefined && error ? null : data,
    setAccount: (account: Account | null) => mutate(account, { revalidate: false }),
  };
}
