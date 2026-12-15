import { Skeleton } from "@/components/ui/skeleton";

/** Dáng của một khối nội dung: tiêu đề + vài dòng. */
export function ContentSkeleton({ cards = 1 }: { cards?: number }) {
  return (
    <div className="stack" role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">Đang tải nội dung…</span>
      {Array.from({ length: cards }, (_, index) => (
        <div className="card skeleton-card" key={index}>
          <Skeleton className="skeleton-title" />
          <Skeleton className="skeleton-line" />
          <Skeleton className="skeleton-line" style={{ width: "86%" }} />
          <Skeleton className="skeleton-line" style={{ width: "62%" }} />
        </div>
      ))}
    </div>
  );
}

/** Dáng của một trang khóa học: tiêu đề trang + lưới thẻ. */
export function PageSkeleton() {
  return (
    <div className="wrap skeleton-page" role="status" aria-busy="true" aria-live="polite">
      <span className="sr-only">Đang tải trang…</span>
      <Skeleton className="skeleton-heading" />
      <Skeleton className="skeleton-line" style={{ width: "min(420px, 70%)" }} />
      <div className="skeleton-grid">
        {Array.from({ length: 8 }, (_, index) => (
          <div className="card skeleton-card" key={index}>
            <Skeleton className="skeleton-title" />
            <Skeleton className="skeleton-line" />
            <Skeleton className="skeleton-line" style={{ width: "70%" }} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** Phủ toàn màn hình trong lúc chuyển trang: thanh điều hướng giả + nội dung giả. */
export function ScreenSkeleton() {
  return (
    <div className="skeleton-screen">
      <div className="skeleton-nav">
        <div className="wrap">
          <Skeleton className="skeleton-logo" />
          <Skeleton className="skeleton-pill" />
        </div>
      </div>
      <PageSkeleton />
    </div>
  );
}

/** Thẻ chuỗi ngày học: dùng lại lớp của StudyHabit nên khoảng cách khớp với thẻ thật. */
export function HabitSkeleton({ compact = false }: { compact?: boolean }) {
  return (
    <article className={`card study-habit${compact ? " study-habit-compact" : ""}`} aria-busy="true">
      <div className="habit-streak">
        <div style={{ display: "grid", gap: 10 }}>
          <Skeleton className="skeleton-title" style={{ width: 150 }} />
          <Skeleton style={{ width: 120, height: 38, borderRadius: 10 }} />
          <Skeleton className="skeleton-line" style={{ width: 90 }} />
        </div>
        <Skeleton className="skeleton-circle" style={{ width: compact ? 62 : 96, height: compact ? 62 : 96 }} />
      </div>
      <div className="habit-goal">
        <div style={{ display: "grid", gap: 10 }}>
          <Skeleton className="skeleton-line" style={{ width: 110 }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 8, justifyItems: "center" }}>
            {Array.from({ length: 7 }, (_, index) => <Skeleton key={index} className="skeleton-circle" style={{ width: 29, height: 29 }} />)}
          </div>
          <Skeleton className="skeleton-line" style={{ width: 140 }} />
          <Skeleton className="skeleton-line" style={{ height: 8, borderRadius: 999 }} />
        </div>
      </div>
    </article>
  );
}

/** Hàng 3 ô thống kê. */
export function StatsSkeleton() {
  return (
    <div className="grid stats" aria-hidden="true">
      {[0, 1, 2].map((index) => (
        <div className="card" key={index} style={{ display: "grid", justifyItems: "center", gap: 10 }}>
          <Skeleton style={{ width: 40, height: 32, borderRadius: 8 }} />
          <Skeleton className="skeleton-line" style={{ width: 100 }} />
        </div>
      ))}
    </div>
  );
}

/** Khối huy hiệu: tiêu đề nhóm + lưới 4 thẻ huy hiệu. */
export function BadgesSkeleton() {
  return (
    <section className="achievements" aria-hidden="true">
      <div className="achievements-heading">
        <Skeleton style={{ width: 200, height: 26, borderRadius: 8 }} />
      </div>
      <Skeleton className="skeleton-line" style={{ width: 120, margin: "16px 0 10px" }} />
      <ul className="grid badge-grid" role="list">
        {Array.from({ length: 4 }, (_, index) => (
          <li className="card badge" key={index}>
            <Skeleton className="skeleton-circle" style={{ width: 84, height: 84 }} />
            <Skeleton className="skeleton-line" style={{ width: "70%", height: 16 }} />
            <Skeleton className="skeleton-line" style={{ width: "85%" }} />
            <Skeleton style={{ width: 70, height: 22, borderRadius: 999 }} />
          </li>
        ))}
      </ul>
    </section>
  );
}
