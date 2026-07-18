import type { ReactNode } from 'react';

const FEATURES = [
  {
    title: 'DevLay agent overlay',
    body: 'A command bar + agent chat sits on top of this app. Sign in once and prompt the agent to edit code, add features, and explain the project — without leaving the page.',
    icon: '⌘',
  },
  {
    title: 'DevLay Master console',
    body: 'A full standalone dev console is served by the engine at /__master/ — file explorer, agent threads, and project memory for deeper sessions.',
    icon: '◧',
  },
  {
    title: 'Dev-only, publish-ready',
    body: 'Build and iterate in the development environment, then publish as a free Starter template that other builders clone with `ace createapp`.',
    icon: '↑',
  },
  {
    title: 'Bring your own model',
    body: 'The agent picks up new Cursor models dynamically — including Grok 4.5 — so you always prompt with the latest.',
    icon: '✦',
  },
];

const STEPS = [
  'Open the DevLay login at the bottom of this page and sign in.',
  'Type a prompt like “add a pricing section to the landing page”.',
  'Watch the agent edit the code — changes hot-reload here instantly.',
  'Open /__master/ for the full DevLay Master console when you want more room.',
];

function Badge({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-400/30 bg-indigo-400/10 px-3 py-1 text-xs font-medium text-indigo-200">
      {children}
    </span>
  );
}

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Ambient background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(60% 50% at 50% 0%, rgba(99,102,241,0.18), transparent 70%), radial-gradient(40% 40% at 85% 20%, rgba(56,189,248,0.10), transparent 70%)',
        }}
      />

      <div className="relative mx-auto flex max-w-5xl flex-col px-6 pb-40 pt-16 sm:pt-24">
        {/* Hero */}
        <header className="flex flex-col items-start gap-6">
          <Badge>
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            DevLay Starter · development-ready
          </Badge>
          <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">
            Build with an agent
            <span className="bg-gradient-to-r from-indigo-300 via-sky-300 to-emerald-300 bg-clip-text text-transparent">
              {' '}
              living inside your app.
            </span>
          </h1>
          <p className="max-w-2xl text-base leading-relaxed text-white/60 sm:text-lg">
            This is a React + Vite starter with{' '}
            <strong className="font-semibold text-white/80">DevLay</strong> already
            wired in — the on-page agent overlay and the DevLay Master console. Clone
            it, sign in, and start prompting your way to a shipped app.
          </p>
          <div className="flex flex-wrap items-center gap-3 pt-2">
            <a
              href="/__master/"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-black transition hover:bg-white/90"
            >
              Open DevLay Master →
            </a>
            <span className="text-sm text-white/40">
              or use the login bar pinned at the bottom of this page
            </span>
          </div>
        </header>

        {/* Feature grid */}
        <section className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition hover:border-white/20 hover:bg-white/[0.05]"
            >
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-indigo-400/30 bg-indigo-400/10 text-lg text-indigo-200">
                {f.icon}
              </div>
              <h3 className="text-base font-semibold text-white">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{f.body}</p>
            </div>
          ))}
        </section>

        {/* How it works */}
        <section className="mt-20">
          <h2 className="text-sm font-semibold uppercase tracking-widest text-white/40">
            Try it in four steps
          </h2>
          <ol className="mt-6 space-y-4">
            {STEPS.map((step, i) => (
              <li key={i} className="flex items-start gap-4">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-sm font-semibold text-white/70">
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-white/70">{step}</p>
              </li>
            ))}
          </ol>
        </section>

        <footer className="mt-24 border-t border-white/10 pt-8 text-xs text-white/35">
          DevLay Starter · powered by the ACE Engine &{' '}
          <code className="text-white/50">@acetoprod/devlay-oss</code>. Edit{' '}
          <code className="text-white/50">packages/frontend/src/App.tsx</code> — or
          just ask the agent to.
        </footer>
      </div>
    </div>
  );
}
