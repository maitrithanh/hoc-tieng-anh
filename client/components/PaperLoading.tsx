import Image from "next/image";

export default function PaperLoading({ fullScreen = false }: { fullScreen?: boolean }) {
  return (
    <div className={fullScreen ? "paper-loading paper-loading-screen" : "paper-loading"} role="status">
      <div className="paper-loading-scene" aria-hidden="true">
        <div className="paper-loading-halo" />
        <span className="paper-loading-spark" />
        <span className="paper-loading-spark" />
        <span className="paper-loading-spark" />
        <div className="paper-loading-book">
          <div className="paper-loading-cover" />
          <div className="paper-loading-pages paper-loading-left" />
          <div className="paper-loading-pages paper-loading-right" />
          <div className="paper-loading-leaf" />
        </div>
        <div className="paper-loading-bird">
          <Image src="/atlas/swallow-loading.webp" alt="" width={520} height={520} loading="eager" unoptimized />
        </div>
      </div>
      <p>{fullScreen ? "Đang mở khóa học…" : "Đang tải nội dung…"}</p>
      <span className="paper-loading-track" aria-hidden="true" />
    </div>
  );
}
