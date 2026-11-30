import type { Metadata } from "next";
import { CaseStudyView } from "@/components/case-study";
import { studyBySlug } from "@/lib/content";

const study = studyBySlug("gapcheck");

export const metadata: Metadata = {
  title: study.title,
  description: study.summary,
};

export default function GapCheckPage() {
  return <CaseStudyView study={study} />;
}
