import type { Metadata } from "next";
import Link from "next/link";
import Brand from "@/components/Brand";
import LandingFeedback from "@/components/LandingFeedback";
import LandingFooter from "@/components/LandingFooter";
import PaperIcon from "@/components/PaperIcon";
import "../atlas.css";

export const metadata: Metadata = { title: "Góp ý" };

export default function FeedbackPage() {
  return (
    <div className="language-landing">
      <header className="atlas-wrap atlas-header info-header">
        <Brand />
        <Link href="/ngon-ngu" className="info-back"><PaperIcon name="arrow-left" />Trở lại</Link>
      </header>
      <main className="atlas-wrap atlas-main feedback-page"><LandingFeedback /></main>
      <LandingFooter />
    </div>
  );
}
