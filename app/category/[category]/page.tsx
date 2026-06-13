import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowRight, ChevronLeft } from "lucide-react"
import { categories, getCategory } from "@/lib/troubleshooting-data"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { Card } from "@/components/ui/card"

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.id }))
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>
}) {
  const { category: categoryId } = await params
  const category = getCategory(categoryId)
  if (!category) notFound()

  const Icon = category.icon

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <SiteHeader />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-12">
          <Link
            href="/"
            className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ChevronLeft className="size-4" />
            All topics
          </Link>

          <div className="mb-8 flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground">
              <Icon className="size-6" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                {category.name}
              </h1>
              <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">
                {category.tagline}
              </p>
            </div>
          </div>

          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
            What&apos;s happening?
          </h2>
          <div className="flex flex-col gap-3">
            {category.symptoms.map((symptom) => (
              <Link
                key={symptom.id}
                href={`/category/${category.id}/${symptom.id}`}
                className="group focus-visible:outline-none"
              >
                <Card className="flex-row items-center justify-between gap-4 rounded-2xl border-border p-4 transition-all hover:border-primary/40 hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-primary/40 sm:p-5">
                  <div className="min-w-0">
                    <h3 className="text-base font-semibold tracking-tight">
                      {symptom.title}
                    </h3>
                    <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
                      {symptom.summary}
                    </p>
                  </div>
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <ArrowRight className="size-4" />
                  </span>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </main>
      <SiteFooter />
    </div>
  )
}
