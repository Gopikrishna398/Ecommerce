function AuthShell({ eyebrow, title, description, children, aside }) {
  return (
    <section className="section-wrap">
      <div className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
        <div className="surface-card overflow-hidden px-6 py-8 sm:px-8 sm:py-10">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="title-lg mt-5">{title}</h1>
          <p className="copy-muted mt-4 max-w-xl">{description}</p>

          <div className="mt-8 grid gap-4">
            <div className="rounded-[24px] bg-[var(--panel-strong)] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Secure session
              </p>
              <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
                Tokens are issued by the backend and attached to requests for protected account areas.
              </p>
            </div>
            <div className="rounded-[24px] bg-[var(--panel-strong)] p-5">
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                Role-aware access
              </p>
              <p className="mt-3 text-sm leading-6 text-[var(--text-muted)]">
                Customer and admin accounts share one user collection while keeping workspaces separate.
              </p>
            </div>
          </div>
        </div>

        <div className="surface-card px-6 py-8 sm:px-8 sm:py-10">{aside || children}</div>
      </div>
    </section>
  );
}

export default AuthShell;
