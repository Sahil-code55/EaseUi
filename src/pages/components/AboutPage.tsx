import {
  ArrowRight,
  Code2,
  Heart,
  Layers3,
  Palette,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import { Link } from "react-router";

const AboutPage = () => {
  const principles = [
    {
      icon: Layers3,
      title: "Reusable",
      description:
        "Components are designed to be reused across different projects and interfaces.",
    },
    {
      icon: Zap,
      title: "Simple",
      description:
        "Clean APIs and straightforward styling keep the components easy to understand.",
    },
    {
      icon: Palette,
      title: "Customizable",
      description:
        "Adapt colors, spacing, states and styles to match your own design system.",
    },
    {
      icon: Code2,
      title: "Developer Friendly",
      description:
        "Built with modern React patterns and TypeScript for a better development experience.",
    },
  ];

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 lg:px-10 lg:py-20">
      {/* Hero */}
      <section className="relative overflow-hidden rounded-3xl border border-[var(--border-color)] bg-[var(--card-bg)] px-6 py-16 sm:px-12 lg:px-16">
        {/* Background glow */}
        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-blue-500/10 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-purple-500/10 blur-3xl" />

        <div className="relative max-w-3xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--border-color)] bg-[var(--bg-color)] px-3 py-1.5 text-sm text-[var(--muted-color)]">
            <Sparkles size={15} className="text-blue-500" />
            About EaseUI
          </div>

          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Build interfaces
            <span className="block bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 bg-clip-text text-transparent">
              without starting over.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-[var(--muted-color)] sm:text-lg">
            EaseUI is a collection of reusable React components created to
            make building modern interfaces faster, simpler, and more
            enjoyable.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/components/button"
              className="group inline-flex items-center gap-2 rounded-xl bg-[var(--primary-color)] px-5 py-3 font-medium text-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-blue-500/20"
            >
              Explore Components
              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>

            <div className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-color)] bg-[var(--bg-color)] px-5 py-3 text-sm text-[var(--muted-color)]">
              <Terminal size={16} />
              React + TypeScript
            </div>
          </div>
        </div>
      </section>

      {/* What is EaseUI */}
      <section className="grid gap-12 py-20 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
            What is EaseUI?
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            A small library with a big purpose.
          </h2>
        </div>

        <div className="space-y-5 text-[var(--muted-color)]">
          <p className="leading-8">
            Building a user interface often means recreating the same patterns
            again and again — buttons, cards, inputs, modals, navigation and
            other common UI elements.
          </p>

          <p className="leading-8">
            EaseUI brings those building blocks together into one place,
            giving developers a starting point they can understand,
            customize, and build upon.
          </p>
        </div>
      </section>

      {/* Principles */}
      <section>
        <div className="mb-10">
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-500">
            Our approach
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Designed around simplicity.
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-[var(--muted-color)]">
            Every component follows a few simple principles that keep the
            library useful without making it complicated.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {principles.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-500/5"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500 transition group-hover:scale-105">
                  <Icon size={21} />
                </div>

                <h3 className="mt-6 text-lg font-semibold">{item.title}</h3>

                <p className="mt-2 text-sm leading-6 text-[var(--muted-color)]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Tech section */}
      <section className="mt-20 rounded-3xl border border-[var(--border-color)] bg-[var(--card-bg)] p-8 sm:p-10">
        <div className="grid gap-10 lg:grid-cols-[1fr_auto] lg:items-center">
          <div>
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/10 text-blue-500">
              <Code2 size={21} />
            </div>

            <h2 className="mt-5 text-2xl font-bold">
              Built with modern tools.
            </h2>

            <p className="mt-3 max-w-2xl leading-7 text-[var(--muted-color)]">
              EaseUI is built around technologies that make component
              development fast, maintainable, and enjoyable.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 lg:max-w-sm lg:justify-end">
            {[
              "React",
              "TypeScript",
              "Tailwind CSS",
              "React Router",
              "Lucide Icons",
            ].map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-color)] bg-[var(--bg-color)] px-3 py-1.5 text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-20 text-center">
        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-500">
          <Heart size={21} />
        </div>

        <h2 className="mt-6 text-3xl font-bold tracking-tight">
          Made to make UI development easier.
        </h2>

        <p className="mx-auto mt-4 max-w-2xl leading-7 text-[var(--muted-color)]">
          EaseUI isn't about adding more complexity to your project. It's
          about giving you a solid starting point and letting you focus on
          building the experience.
        </p>

        <Link
          to="/components/button"
          className="group mt-7 inline-flex items-center gap-2 font-medium text-blue-500"
        >
          Start exploring
          <ArrowRight
            size={17}
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </section>
    </div>
  );
};

export default AboutPage;