import { Suspense } from "react";
import { notFound } from "next/navigation";
import { WritingScreen } from "@/components/WritingScreen";
import { CharacterCategory } from "@/types";

const VALID_CATEGORIES: CharacterCategory[] = ["capital", "small", "number"];

export function generateStaticParams() {
  return VALID_CATEGORIES.map((category) => ({ category }));
}

interface WritePageProps {
  params: Promise<{ category: string }>;
}

async function WriteCategoryContent({ params }: WritePageProps) {
  const { category } = await params;

  if (!VALID_CATEGORIES.includes(category as CharacterCategory)) {
    notFound();
  }

  return <WritingScreen category={category as CharacterCategory} />;
}

export default function WritePage({ params }: WritePageProps) {
  return (
    <Suspense fallback={null}>
      <WriteCategoryContent params={params} />
    </Suspense>
  );
}
