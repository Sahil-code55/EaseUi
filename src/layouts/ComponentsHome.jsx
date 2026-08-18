import {
  Accessibility,
  ArrowRight,
  Code2,
  Palette,
  Sparkles,
  Zap,
} from "lucide-react";
import { Link } from "react-router";

const components = [
  {
    name: "Button",
    description: "Interactive buttons with multiple variants and sizes.",
    icon: "B",
    color: "bg-blue-500",
    route: "/components/button",
  },
  {
    name: "Card",
    description: "Versatile containers for organizing your content.",
    icon: "C",
    color: "bg-purple-500",
    route: "/components/card",
  },
  {
    name: "Modal",
    description: "Dialog overlays for focused user interactions.",
    icon: "M",
    color: "bg-orange-500",
    route: "/components/modal",
  },
  {
    name: "Input",
    description: "Form inputs with flexible styling options.",
    icon: "I",
    color: "bg-emerald-500",
    route: "/components/input",
  },
  {
    name: "Form",
    description: "Structured forms for collecting user information.",
    icon: "F",
    color: "bg-red-500",
    route: "/components/form",
  },
  {
    name: "Navbar",
    description: "Navigation patterns for modern interfaces.",
    icon: "N",
    color: "bg-cyan-500",
    route: "/components/navbar",
  },
  {
    name: "Carousel",
    description: "Scrollable content presentations and galleries.",
    icon: "C",
    color: "bg-pink-500",
    route: "/components/carousel",
  },
  {
    name: "Tooltip",
    description: "Helpful contextual information for interface elements.",
    icon: "T",
    color: "bg-yellow-500",
    route: "/components/tooltip",
  },
  {
    name: "Layout",
    description: "Flexible structures for organizing page content.",
    icon: "L",
    color: "bg-indigo-500",
    route: "/components/layout",
  },
];

const ComponentsHome = () => {
  return (
    <div className="mx-auto max-w-6xl px-6 py-10 lg:px-10">
      {/* Hero */}
      <section>
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 via-blue-500 to-sky-400 text-white shadow-lg shadow-blue-500/20">
            <Sparkles size={22} />
          </div>

          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Components
            </h1>

            <p className="mt-0.5 text-sm text-[var(--muted-color)]">
              Beautiful, accessible, and customizable UI components
            </p>
          </div>
        </div>
      </section>

      {/* Feature cards */}
      <section className="mt-9 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <FeatureCard
          icon={<Zap size={17} />}
          title="Performance"
          description="Optimized for speed and efficiency"
        />

        <FeatureCard
          icon={<Palette size={17} />}
          title="Customizable"
          description="Easy to theme and style"
        />

        <FeatureCard
          icon={<Code2 size={17} />}
          title="Type-Safe"
          description="Full TypeScript support"
        />

        <FeatureCard
          icon={<Accessibility size={17} />}
          title="Accessible"
          description="WCAG-friendly components"
        />
      </section>

      {/* All Components */}
      <section className="mt-10">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-xl font-bold">
              All Components
            </h2>

            <p className="mt-1 text-sm text-[var(--muted-color)]">
              Explore the building blocks of EaseUI.
            </p>
          </div>

          <span className="hidden text-xs text-[var(--muted-color)] sm:block">
            {components.length} components
          </span>
        </div>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {components.map((component) => (
            <ComponentCard
              key={component.name}
              component={component}
            />
          ))}
        </div>
      </section>
    </div>
  );
};



/* Feature Card */

// const FeatureCard = ({
//   icon,
//   title,
//   description,
// }: {
//   icon: React.ReactNode;
//   title: string;
//   description: string;
// }) => {
//   return (
//     <div className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4 transition hover:border-blue-500/30">
//       <div className="flex items-center gap-3">
//         <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-purple-500 via-blue-500 to-sky-400 text-white">
//           {icon}
//         </div>

//         <div>
//           <h3 className="text-sm font-semibold">
//             {title}
//           </h3>

//           <p className="mt-0.5 text-xs text-[var(--muted-color)]">
//             {description}
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

/* Component Card */

// const ComponentCard = ({
//   component,
// }: {
//   component: (typeof components)[number];
// }) => {
//   return (
//     <Link
//       to={component.route}
//       className="group rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-5 transition duration-200 hover:-translate-y-0.5 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/5"
//     >
//       <div
//         className={`flex h-11 w-11 items-center justify-center rounded-xl ${component.color} text-sm font-bold text-white`}
//       >
//         {component.icon}
//       </div>

//       <h3 className="mt-4 text-base font-semibold">
//         {component.name}
//       </h3>

//       <p className="mt-2 min-h-[40px] text-xs leading-5 text-[var(--muted-color)]">
//         {component.description}
//       </p>

//       <div className="mt-4 flex items-center gap-1.5 text-xs font-medium text-blue-500">
//         View component

//         <ArrowRight
//           size={14}
//           className="transition-transform duration-200 group-hover:translate-x-1"
//         />
//       </div>
//     </Link>
//   );
// };

export default ComponentsHome;