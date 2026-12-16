import { ContentSkeleton } from "@/components/CourseSkeleton";
import "@/app/onboarding.css";

// Có class .onb để header/footer của khóa vẫn ẩn trong lúc chờ, không nháy ra rồi mới biến mất.
export default function Loading() {
  return <div className="wrap"><div className="onb"><ContentSkeleton /></div></div>;
}
