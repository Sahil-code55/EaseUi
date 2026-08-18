import {
  ArrowRight,
  Bell,
  ChevronLeft,
  ChevronRight,
  Info,
  Menu,
  Search,
} from "lucide-react";
import { Link } from "react-router";

const compositions = [
  {
    title: "Button Showcase",
    description: "Different button styles working together.",
    components: ["Button", "Tooltip"],
    type: "buttons",
    route: "/components/button",
  },
  {
    title: "Navigation Bar",
    description: "A clean navigation composition with actions.",
    components: ["Navbar", "Button", "Tooltip"],
    type: "navbar",
    route: "/components/navbar",
  },
  {
    title: "Card Collection",
    description: "Cards arranged into a simple content section.",
    components: ["Card", "Button", "Tooltip"],
    type: "cards",
    route: "/components/card",
  },
  {
    title: "Form Section",
    description: "A compact form using inputs and actions.",
    components: ["Card", "Input", "Button"],
    type: "form",
    route: "/components/input",
  },
  {
    title: "Carousel Section",
    description: "Content carousel with cards and controls.",
    components: ["Carousel", "Card", "Button"],
    type: "carousel",
    route: "/components/carousel",
  },
  {
    title: "Information Panel",
    description: "A simple information block with context.",
    components: ["Card", "Tooltip", "Button"],
    type: "info",
    route: "/components/tooltip",
  },
];

const TemplatesPage = () => {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
      {/* Header */}
      <section className="border-b border-[var(--border-color)] pb-9">
        <p className="text-sm font-medium text-blue-500">
          Templates
        </p>

        <h1 className="mt-3 text-4xl font-bold tracking-tight">
          Build with
          <span className="text-blue-500"> EaseUI.</span>
        </h1>

        <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted-color)]">
          Small interface compositions built by combining EaseUI components.
          Explore them and discover how individual components work together.
        </p>
      </section>

      {/* Templates */}
      <section className="pt-10">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-500">
            Compositions
          </p>

          <h2 className="mt-1.5 text-xl font-bold">
            Components in action.
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {compositions.map((item) => (
            <CompositionCard
              key={item.title}
              item={item}
            />
          ))}
        </div>
      </section>
    </div>
  );
};

type CompositionCardProps = {
  item: {
    title: string;
    description: string;
    components: string[];
    type: string;
    route: string;
  };
};

const CompositionCard = ({ item }: CompositionCardProps) => {
  return (
    <article className="group overflow-hidden rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] transition duration-300 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5">
      {/* Small Preview */}
      <div className="h-40 overflow-hidden bg-[var(--bg-color)] p-3">
        <div className="h-full overflow-hidden rounded-lg border border-[var(--border-color)] bg-[var(--card-bg)]">
          <CompositionPreview type={item.type} />
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <h3 className="text-base font-semibold">
          {item.title}
        </h3>

        <p className="mt-1.5 text-xs leading-5 text-[var(--muted-color)]">
          {item.description}
        </p>

        {/* Component tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.components.map((component) => (
            <span
              key={component}
              className="rounded-md border border-[var(--border-color)] bg-[var(--bg-color)] px-2 py-0.5 text-[10px] text-[var(--muted-color)]"
            >
              {component}
            </span>
          ))}
        </div>

        {/* Real navigation */}
        <Link
          to={item.route}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-medium text-blue-500"
        >
          View component
          <ArrowRight
            size={13}
            className="transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </article>
  );
};

const CompositionPreview = ({ type }: { type: string }) => {
  switch (type) {
    case "buttons":
      return <ButtonsPreview />;

    case "navbar":
      return <NavbarPreview />;

    case "cards":
      return <CardsPreview />;

    case "form":
      return <FormPreview />;

    case "carousel":
      return <CarouselPreview />;

    case "info":
      return <InfoPreview />;

    default:
      return null;
  }
};

/* Buttons */

const ButtonsPreview = () => (
  <div className="flex h-full flex-col items-center justify-center gap-2">
    <div className="flex gap-1.5">
      <button className="rounded-md bg-blue-500 px-3 py-1.5 text-[9px] text-white">
        Primary
      </button>

      <button className="rounded-md border border-[var(--border-color)] px-3 py-1.5 text-[9px]">
        Outline
      </button>
    </div>

    <div className="flex gap-1.5">
      <button className="rounded-md bg-red-500/10 px-3 py-1.5 text-[9px] text-red-500">
        Delete
      </button>

      <button className="rounded-md bg-[var(--bg-color)] px-3 py-1.5 text-[9px] text-[var(--muted-color)]">
        Ghost
      </button>
    </div>
  </div>
);

/* Navbar */

const NavbarPreview = () => (
  <div>
    <div className="flex items-center justify-between border-b border-[var(--border-color)] px-3 py-2">
      <div className="flex items-center gap-1.5">
        <div className="h-5 w-5 rounded-md bg-blue-500" />

        <span className="text-[9px] font-semibold">
          EaseUI
        </span>
      </div>

      <div className="hidden gap-3 text-[8px] text-[var(--muted-color)] sm:flex">
        <span>Home</span>
        <span>Components</span>
        <span>About</span>
      </div>

      <button className="rounded-md bg-blue-500 px-2 py-1 text-[7px] text-white">
        Start
      </button>

      <Menu size={13} className="sm:hidden" />
    </div>

    <div className="flex h-[92px] items-center justify-center">
      <span className="text-[9px] text-[var(--muted-color)]">
        Navigation composition
      </span>
    </div>
  </div>
);

/* Cards */

const CardsPreview = () => (
  <div className="grid h-full grid-cols-2 gap-2 p-3">
    {[1, 2, 3, 4].map((item) => (
      <div
        key={item}
        className="rounded-md border border-[var(--border-color)] p-2"
      >
        <div className="h-5 w-5 rounded bg-blue-500/10" />

        <div className="mt-2 h-1.5 w-10 rounded bg-[var(--text-color)] opacity-50" />

        <div className="mt-1.5 h-1.5 w-14 rounded bg-[var(--border-color)]" />
      </div>
    ))}
  </div>
);

/* Form */

const FormPreview = () => (
  <div className="flex h-full items-center justify-center p-3">
    <div className="w-full max-w-[210px]">
      <div className="mb-2 h-2 w-14 rounded bg-[var(--text-color)] opacity-50" />

      <div className="space-y-2">
        <div className="h-7 rounded-md border border-[var(--border-color)] px-2">
          <span className="text-[8px] text-[var(--muted-color)]">
            Name
          </span>
        </div>

        <div className="h-7 rounded-md border border-[var(--border-color)] px-2">
          <span className="text-[8px] text-[var(--muted-color)]">
            Email
          </span>
        </div>

        <button className="w-full rounded-md bg-blue-500 py-1.5 text-[8px] text-white">
          Submit
        </button>
      </div>
    </div>
  </div>
);

/* Carousel */

const CarouselPreview = () => (
  <div className="flex h-full items-center justify-center p-3">
    <div className="relative w-full max-w-[210px]">
      <div className="rounded-md border border-[var(--border-color)] p-2">
        <div className="h-16 rounded bg-blue-500/10" />

        <div className="mt-2 h-2 w-14 rounded bg-[var(--text-color)] opacity-50" />

        <div className="mt-1 h-1.5 w-20 rounded bg-[var(--border-color)]" />
      </div>

      <button className="absolute left-1 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border-color)] bg-[var(--card-bg)] p-1">
        <ChevronLeft size={10} />
      </button>

      <button className="absolute right-1 top-1/2 -translate-y-1/2 rounded-full border border-[var(--border-color)] bg-[var(--card-bg)] p-1">
        <ChevronRight size={10} />
      </button>
    </div>
  </div>
);

/* Info */

const InfoPreview = () => (
  <div className="flex h-full items-center justify-center p-3">
    <div className="w-full max-w-[210px] rounded-md border border-[var(--border-color)] p-3">
      <div className="flex gap-2">
        <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-blue-500/10 text-blue-500">
          <Info size={13} />
        </div>

        <div>
          <div className="h-2 w-16 rounded bg-[var(--text-color)] opacity-50" />

          <div className="mt-2 h-1.5 w-28 rounded bg-[var(--border-color)]" />
          <div className="mt-1 h-1.5 w-20 rounded bg-[var(--border-color)]" />
        </div>
      </div>
    </div>
  </div>
);

export default TemplatesPage;