export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-1 px-4 py-8 text-center sm:px-6">
        <p className="text-sm font-medium text-foreground">
          This portal never asks for your password.
        </p>
        <p className="text-xs text-muted-foreground">
          FixIt guides you to secure self-service fixes. We&apos;ll never
          request passwords or MFA codes.
        </p>
      </div>
    </footer>
  )
}
