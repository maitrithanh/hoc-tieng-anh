"use client";

import * as m from "motion/react-m";
import Link from "next/link";
import PaperIcon from "@/components/PaperIcon";
import "@/app/flow.css";

export type FlowStage = { key: string; label: string; href?: string; onSelect?: () => void };

/**
 * Thanh các giai đoạn (Học → Luyện tập → Kiểm tra → Kết quả): giai đoạn đã qua có dấu tick, hiện tại được nhấn mạnh,
 * phần còn lại mờ. Dùng chung cho bài học (liên kết giữa các trang) và trang IPA (chuyển bước tại chỗ).
 */
export default function FlowStages({ stages, current, label, checked = current }: { stages: FlowStage[]; current: number; label: string; checked?: number }) {
  const last = Math.max(stages.length - 1, 1);
  return (
    <nav className="flow" aria-label={label} style={{ "--n": stages.length } as React.CSSProperties}>
      <div className="flow-track" aria-hidden="true">
        <m.span className="flow-fill" initial={false} animate={{ scaleX: Math.min(checked, current) / last }} transition={{ duration: 0.4, ease: [0.2, 0.7, 0.3, 1] }} />
      </div>
      <ol className="flow-stages">
        {stages.map((stage, i) => {
          const state = i === current ? "current" : i < checked ? "done" : "todo";
          const content = (
            <>
              <m.span className="flow-dot" aria-hidden="true" animate={{ scale: state === "current" ? 1.12 : 1 }} transition={{ type: "spring", stiffness: 400, damping: 22 }}>
                {state === "done" ? <PaperIcon name="check" size={14} /> : i + 1}
              </m.span>
              <span className="flow-name">{stage.label}</span>
            </>
          );
          return (
            <li key={stage.key} data-state={state}>
              {stage.href
                ? <Link href={stage.href} scroll={false} aria-current={state === "current" ? "step" : undefined}>{content}</Link>
                : <button type="button" onClick={stage.onSelect} aria-current={state === "current" ? "step" : undefined}>{content}</button>}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
