

// type Props = {};

// const HomePage = ({}: Props) => {
//   return <div>HomePage</div>;
// };

// export default HomePage;


import {
  ArrowRight,
  Check,
  Code2,
  Copy,
  Layers3,
  Moon,
  Sparkles,
  Star,
  Zap,
} from "lucide-react";
import { Link } from "react-router";

type Props = {};

const HomePage = ({}: Props) => {
  const components = [
    {
      name: "Buttons",
      description: "Clear actions with flexible variants.",
      icon: Zap,
      path: "/components/button",
    },
    {
      name: "Inputs",
      description: "Simple and accessible form controls.",
      icon: Code2,
      path: "/components/input",
    },
    {
      name: "Cards",
      description: "Flexible containers for your content.",
      icon: Layers3,
      path: "/components/card",
    },
    {
      name: "Modals",
      description: "Focused interactions without the clutter.",
      icon: Sparkles,
      path: "/components/modal",
    },
    {
      name: "Navbar",
      description: "Navigation patterns for modern apps.",
      icon: Moon,
      path: "/components/navbar",
    },
  ];

  return (
    <div className="-m-6 min-h-[calc(100vh-80px)] overflow-hidden">
      {/* Background */}
      <div className="relative">
        <div className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[500px] w-[700px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-[120px]" />

        {/* Hero */}
        <section className="mx-auto max-w-7xl px-6 pb-20 pt-24 lg:px-10 lg:pt-32">
          <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_0.95fr]">
            {/* Left */}
            <div>
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--card-bg)] px-3 py-1.5 text-sm text-[var(--muted-color)] shadow-sm">
                <Sparkles size={15} className="text-blue-500" />
                Modern React UI Components
              </div>

              <h1 className="max-w-3xl text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
                Build beautiful
                <span className="block bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
                  interfaces, faster.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-lg leading-8 text-[var(--muted-color)]">
                EaseUI is a collection of clean, reusable React components
                designed to help you build modern interfaces without starting
                from scratch.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/components/button"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[var(--primary-color)] px-5 py-3 font-medium text-white shadow-lg shadow-blue-500/20 transition hover:-translate-y-0.5 hover:shadow-xl"
                >
                  Explore Components
                  <ArrowRight
                    size={17}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </Link>

                <button className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] px-5 py-3 font-medium transition hover:-translate-y-0.5 hover:border-blue-500/40">
                  <Copy size={16} />
                  Copy & Build
                </button>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6 text-sm text-[var(--muted-color)]">
                <div className="flex items-center gap-2">
                  <Check size={16} className="text-green-500" />
                  Reusable
                </div>

                <div className="flex items-center gap-2">
                  <Check size={16} className="text-green-500" />
                  Developer friendly
                </div>

                <div className="flex items-center gap-2">
                  <Check size={16} className="text-green-500" />
                  TypeScript ready
                </div>
              </div>
            </div>

            {/* Component Preview */}
            <div className="relative">
              <div className="absolute -inset-5 rounded-[32px] bg-gradient-to-r from-blue-500/10 via-purple-500/10 to-pink-500/10 blur-2xl" />

              <div className="preview-card relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-2xl">

              {/* Animated shine */}
               <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-3xl">
                 <div className="preview-shine absolute -left-[80%] top-0 h-full w-[45%] rotate-[20deg] bg-gradient-to-r from-transparent via-white/20 to-transparent blur-md" />
               </div>

                {/* Window header */}
                <div className="flex items-center justify-between border-b border-[var(--border-color)] px-5 py-4">
                  <div className="flex gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
                    <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
                  </div>

                  <div className="rounded-md border border-[var(--border-color)] px-3 py-1 text-xs text-[var(--muted-color)]">
                    Preview
                  </div>
                </div>

                {/* Preview content */}
                <div className="space-y-5 p-6">
                  <div>
                    <p className="text-xs font-medium uppercase tracking-widest text-blue-500">
                      Component showcase
                    </p>

                    <h3 className="mt-2 text-xl font-semibold">
                      Everything you need.
                    </h3>
                  </div>

                  {/* Buttons */}
                  <div className="rounded-2xl border border-[var(--border-color)] p-5">
                    <p className="mb-4 text-sm font-medium">Button variants</p>

                    <div className="flex flex-wrap gap-3">
                      <button className="rounded-lg bg-[var(--primary-color)] px-4 py-2 text-sm font-medium text-white">
                        Primary
                      </button>

                      <button className="rounded-lg border border-[var(--border-color)] px-4 py-2 text-sm font-medium">
                        Secondary
                      </button>

                      <button className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white dark:bg-white dark:text-black">
                        Dark
                      </button>
                    </div>
                  </div>

                  {/* Input */}
                  <div className="rounded-2xl border border-[var(--border-color)] p-5">
                    <p className="mb-3 text-sm font-medium">Input</p>

                    <div className="flex items-center rounded-lg border border-[var(--border-color)] px-3 py-2.5">
                      <span className="text-sm text-[var(--muted-color)]">
                        Search components...
                      </span>
                    </div>
                  </div>

                  {/* Mini card */}
                  <div className="rounded-2xl border border-[var(--border-color)] p-5">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium">Ready to build?</p>
                        <p className="mt-1 text-sm text-[var(--muted-color)]">
                          Start with a component.
                        </p>
                      </div>

                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                        <Star size={18} />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Component strip */}
        <section className="border-y border-[var(--border-color)] bg-[var(--card-bg)]/50">
          <div className="mx-auto max-w-7xl px-6 py-5 lg:px-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <p className="text-sm text-[var(--muted-color)]">
                Designed for modern React projects
              </p>

              <div className="flex flex-wrap gap-3">
                {["React", "TypeScript", "Tailwind CSS", "Reusable UI"].map(
                  (item) => (
                    <span
                      key={item}
                      className="rounded-full border border-[var(--border-color)] px-3 py-1 text-xs font-medium"
                    >
                      {item}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Components */}
        <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
                Explore the library
              </p>

              <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                Components that get out of your way.
              </h2>

              <p className="mt-4 max-w-2xl text-[var(--muted-color)]">
                Browse the building blocks behind modern interfaces and learn
                how each component works.
              </p>
            </div>

            <Link
              to="/components/button"
              className="group inline-flex items-center gap-2 text-sm font-medium text-blue-500"
            >
              View all components
              <ArrowRight
                size={16}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {components.map((component) => {
              const Icon = component.icon;

              return (
                <Link
                  key={component.name}
                  to={component.path}
                  className="group rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
                      <Icon size={21} />
                    </div>

                    <ArrowRight
                      size={18}
                    className="text-[var(--muted-color)] transition group-hover:translate-x-1 group-hover:text-blue-500"
                    />
                  </div>

                  <h3 className="mt-6 text-lg font-semibold">
                    {component.name}
                  </h3>

                <p className="mt-2 text-sm leading-6 text-[var(--muted-color)]">
                    {component.description}
                  </p>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Bottom CTA */}
        <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
          <div className="relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-purple-500/10 p-8 sm:p-12">
            <div className="pointer-events-none absolute -right-20 -top-20 h-60 w-60 rounded-full bg-blue-500/10 blur-3xl" />

            <div className="relative max-w-2xl">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500 text-white">
                <Sparkles size={19} />
              </div>

              <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
                Your next interface starts here.
              </h2>

              <p className="mt-4 leading-7 text-[var(--muted-color)]">
                Explore the documentation, understand the components, and
                create something great with EaseUI.
              </p>

              <Link
                to="/components/button"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[var(--primary-color)] px-5 py-3 font-medium text-white transition hover:opacity-90"
              >
                Start exploring
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;