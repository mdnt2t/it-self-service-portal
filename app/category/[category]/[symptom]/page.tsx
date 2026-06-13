import { notFound } from "next/navigation"
import { categories, getSymptom } from "@/lib/troubleshooting-data"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { FixFlow } from "@/components/fix-flow"

export function generateStaticParams() {
  return categories.flatMap((c) =>
    c.symptoms.map((s) => ({ category: c.id, symptom: s.id })),
  )
}

export default async function SymptomPage({
  params,
}: {
  params: Promise<{ category: string; symptom: string }>
}) {
  const { category: categoryId, symptom: symptomId } = await params
  const result = getSymptom(categoryId, symptomId)
  if (!result) notFound()

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <FixFlow
          categoryId={result.category.id}
          categoryName={result.category.name}
          symptom={result.symptom}
        />
      </main>
      <SiteFooter />
    </div>
  )
}
