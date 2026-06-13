"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { ArrowRight, Search, ShieldCheck } from "lucide-react"
import { categories, type Symptom } from "@/lib/troubleshooting-data"
import { Card } from "@/components/ui/card"

type SearchHit = {
  categoryId: string
  categoryName: string
  symptom: Symptom
}

export function HomeView() {
  const router = useRouter()
  const [query, setQuery] = useState("")

  const allSymptoms: SearchHit[] = useMemo(
    () =>
      categories.flatMap((c) =>
        c.symptoms.map((s) => ({
          categoryId: c.id,
          categoryName: c.name,
          symptom: s,
        })),
      ),
    [],
  )

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return []
    return allSymptoms
      .filter((hit) => {
        const haystack =
          `${hit.symptom.title} ${hit.symptom.summary} ${hit.categoryName}`.toLowerCase()
        return haystack.includes(q)
      })
      .slice(0, 6)
  }, [allSymptoms, query])

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      {/* Hero */}
      <section className="pt-12 pb-8 text-center sm:pt-20 sm:pb-12">
        <div className="mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
          <ShieldCheck className="size-3.5 text-primary" />
          Secure, guided self-service
        </div>
        <h1 className="text-balance text-3xl font-semibold tracking-tight sm:text-5xl">
          Fix common IT issues in minutes
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-pretty leading-relaxed text-muted-foreground sm:text-lg">
          Walk through clear, step-by-step fixes for everyday tech problems. If
          it&apos;s still not solved, we&apos;ll hand you off to IT with everything
          you tried.
        </p>

        {/* Search */}
        <div className="relative mx-auto mt-8 max-w-xl text-left">
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Describe your issue or browse common topics."
              aria-label="Search for an issue"
              className="h-14 w-full rounded-2xl border border-border bg-card pl-12 pr-4 text-base shadow-sm outline-none transition-colors placeholder:text-muted-foreground focus-visible:border-primary focus-visible:ring-2 focus-visible:ring-primary/30"
            />
          </div>

          {results.length > 0 && (
            <div className="absolute z-20 mt-2 w-full overflow-hidden rounded-2xl border border-border bg-popover shadow-lg">
              <ul className="max-h-80 overflow-auto py-1">
                {results.map((hit) => (
                  <li key={`${hit.categoryId}-${hit.symptom.id}`}>
                    <button
                      onClick={() =>
                        router.push(
                          `/category/${hit.categoryId}/${hit.symptom.id}`,
                        )
                      }
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors hover:bg-accent"
                    >
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-medium">
                          {hit.symptom.title}
                        </span>
                        <span className="block truncate text-xs text-muted-foreground">
                          {hit.categoryName}
                        </span>
                      </span>
                      <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {query.trim() && results.length === 0 && (
            <div className="absolute z-20 mt-2 w-full rounded-2xl border border-border bg-popover px-4 py-3 text-sm text-muted-foreground shadow-lg">
              No matches. Try browsing a category below.
            </div>
          )}
        </div>
      </section>

      {/* Categories */}
      <section className="pb-16">
        <h2 className="mb-4 text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          Browse common topics
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon
            return (
              <Link
                key={category.id}
                href={`/category/${category.id}`}
                className="group focus-visible:outline-none"
              >
                <Card className="h-full gap-0 rounded-2xl border-border p-5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md group-focus-visible:ring-2 group-focus-visible:ring-primary/40">
                  <div className="mb-4 flex size-11 items-center justify-center rounded-xl bg-accent text-accent-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                    <Icon className="size-5" />
                  </div>
                  <h3 className="flex items-center gap-1.5 text-base font-semibold tracking-tight">
                    {category.name}
                    <ArrowRight className="size-4 -translate-x-1 text-muted-foreground opacity-0 transition-all group-hover:translate-x-0 group-hover:opacity-100" />
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {category.tagline}
                  </p>
                </Card>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}
