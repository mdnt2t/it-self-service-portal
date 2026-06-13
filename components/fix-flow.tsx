"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronLeft,
  Copy,
  ExternalLink,
  LifeBuoy,
  PartyPopper,
  RotateCcw,
} from "lucide-react"
import type { Symptom } from "@/lib/troubleshooting-data"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

type Phase = "steps" | "success" | "escalation"

export function FixFlow({
  categoryId,
  categoryName,
  symptom,
}: {
  categoryId: string
  categoryName: string
  symptom: Symptom
}) {
  const [phase, setPhase] = useState<Phase>("steps")
  const [stepIndex, setStepIndex] = useState(0)
  const [triedCount, setTriedCount] = useState(0)
  const [copied, setCopied] = useState(false)

  const totalSteps = symptom.steps.length
  const currentStep = symptom.steps[stepIndex]
  const triedSteps = symptom.steps.slice(0, triedCount)

  function handleYes() {
    setTriedCount(stepIndex + 1)
    setPhase("success")
  }

  function handleNo() {
    const nextTried = stepIndex + 1
    setTriedCount(nextTried)
    if (stepIndex < totalSteps - 1) {
      setStepIndex(stepIndex + 1)
    } else {
      setPhase("escalation")
    }
  }

  function restart() {
    setPhase("steps")
    setStepIndex(0)
    setTriedCount(0)
    setCopied(false)
  }

  const ticketSummary = buildSummary(categoryName, symptom, triedSteps)

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(ticketSummary)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-8 sm:px-6 sm:py-12">
      <Link
        href={`/category/${categoryId}`}
        className="mb-6 inline-flex items-center gap-1 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
      >
        <ChevronLeft className="size-4" />
        {categoryName}
      </Link>

      <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
        {symptom.title}
      </h1>
      <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">
        {symptom.summary}
      </p>

      {phase === "steps" && (
        <div className="mt-8">
          {/* Progress */}
          <div className="mb-6">
            <div className="mb-2 flex items-center justify-between text-xs font-medium text-muted-foreground">
              <span>
                Step {stepIndex + 1} of {totalSteps}
              </span>
              <span>Start simple, then escalate</span>
            </div>
            <div className="flex gap-1.5" aria-hidden="true">
              {symptom.steps.map((_, i) => (
                <div
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${
                    i <= stepIndex ? "bg-primary" : "bg-border"
                  }`}
                />
              ))}
            </div>
          </div>

          <Card className="gap-0 rounded-2xl border-border p-6">
            <div className="mb-4 flex size-9 items-center justify-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">
              {stepIndex + 1}
            </div>
            <h2 className="text-lg font-semibold tracking-tight">
              {currentStep.title}
            </h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              {currentStep.detail}
            </p>

            <div className="mt-6 border-t border-border pt-5">
              <p className="mb-3 text-sm font-medium">Did this fix it?</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button
                  onClick={handleYes}
                  className="h-11 flex-1 gap-2 bg-[var(--success)] text-[var(--success-foreground)] hover:bg-[var(--success)]/90"
                >
                  <Check className="size-4" />
                  Yes, it&apos;s fixed
                </Button>
                <Button
                  onClick={handleNo}
                  variant="outline"
                  className="h-11 flex-1 gap-2"
                >
                  {stepIndex < totalSteps - 1
                    ? "No, next step"
                    : "No, contact IT"}
                  <ArrowRight className="size-4" />
                </Button>
              </div>
            </div>
          </Card>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            We&apos;ll never ask for your password or MFA code.
          </p>
        </div>
      )}

      {phase === "success" && (
        <Card className="mt-8 items-center gap-0 rounded-2xl border-border p-8 text-center">
          <div className="flex size-14 items-center justify-center rounded-full bg-[var(--success)]/15 text-[var(--success)]">
            <PartyPopper className="size-7" />
          </div>
          <h2 className="mt-4 text-xl font-semibold tracking-tight">
            Nice — you&apos;re all set
          </h2>
          <p className="mt-2 max-w-sm text-pretty leading-relaxed text-muted-foreground">
            Glad that did the trick. You resolved this in {triedCount}{" "}
            {triedCount === 1 ? "step" : "steps"} without needing a ticket.
          </p>
          <div className="mt-6 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Button
              className="h-11 gap-2"
              render={<Link href="/">Back to home</Link>}
            />
            <Button
              variant="outline"
              className="h-11 gap-2"
              onClick={restart}
            >
              <RotateCcw className="size-4" />
              Start over
            </Button>
          </div>
        </Card>
      )}

      {phase === "escalation" && (
        <div className="mt-8">
          <Card className="gap-0 rounded-2xl border-border p-6 sm:p-8">
            <div className="flex size-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
              <LifeBuoy className="size-6" />
            </div>
            <h2 className="mt-4 text-xl font-semibold tracking-tight">
              Still stuck? Let&apos;s get you to IT
            </h2>
            <p className="mt-2 text-pretty leading-relaxed text-muted-foreground">
              You&apos;ve tried the common fixes. Copy the summary below into your
              ticket so IT can pick up right where you left off — no need to
              repeat yourself.
            </p>

            {symptom.escalationHint && (
              <p className="mt-4 rounded-xl bg-accent/60 px-4 py-3 text-sm text-accent-foreground">
                <span className="font-medium">Helpful detail to add:</span>{" "}
                {symptom.escalationHint}
              </p>
            )}

            {/* Summary preview */}
            <div className="mt-5 rounded-xl border border-border bg-muted/40 p-4">
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Ticket summary
              </p>
              <div className="space-y-1.5 text-sm">
                <p>
                  <span className="text-muted-foreground">Category:</span>{" "}
                  {categoryName}
                </p>
                <p>
                  <span className="text-muted-foreground">Issue:</span>{" "}
                  {symptom.title}
                </p>
                <p className="text-muted-foreground">Steps already tried:</p>
                <ul className="space-y-1">
                  {triedSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-[var(--success)]" />
                      <span>{step.title}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Button
                onClick={copySummary}
                variant="outline"
                className="h-11 flex-1 gap-2"
              >
                {copied ? (
                  <>
                    <Check className="size-4 text-[var(--success)]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="size-4" />
                    Copy ticket summary
                  </>
                )}
              </Button>
              <Button
                className="h-11 flex-1 gap-2"
                render={
                  <a
                    href="https://example.com/it-support"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <span>Open a ticket</span>
                    <ExternalLink className="size-4" />
                  </a>
                }
              />
            </div>
          </Card>

          <button
            onClick={restart}
            className="mx-auto mt-4 flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <RotateCcw className="size-4" />
            Try the steps again
          </button>
        </div>
      )}
    </div>
  )
}

function buildSummary(
  categoryName: string,
  symptom: Symptom,
  triedSteps: Symptom["steps"],
): string {
  const lines = [
    `IT Support Request — submitted via FixIt self-service`,
    ``,
    `Category: ${categoryName}`,
    `Issue: ${symptom.title}`,
    `Summary: ${symptom.summary}`,
    ``,
    `Steps already tried (self-service):`,
    ...triedSteps.map((s, i) => `  ${i + 1}. ${s.title}`),
    ``,
    `Outcome: Not resolved after self-service steps. Requesting IT assistance.`,
  ]
  return lines.join("\n")
}
