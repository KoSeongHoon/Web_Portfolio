import type { Metadata } from "next";
import { CaseStudyView } from "@/components/case-study";
import { studyBySlug } from "@/lib/content";

const study = studyBySlug("planner");

export const metadata: Metadata = {
  title: study.title,
  description: study.summary,
};

export default function PlannerPage() {
  return <CaseStudyView study={study} />;
}
