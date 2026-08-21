import { Navbar } from "@/components/navbar";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const NavbarPage = () => {

  const propsData = [
  {
    prop: "variant",
    type: '"dark" | "light" | "primary" | "glass"',
    default: '"light"',
    description: "Controls the visual style of the navbar.",
  },
  {
    prop: "size",
    type: '"default" | "sm" | "lg" | "xl"',
    default: '"default"',
    description: "Controls the height of the navbar.",
  },
  {
    prop: "asChild",
    type: "boolean",
    default: "false",
    description: "Renders the navbar using the child element instead of the default nav element.",
  },
  {
    prop: "animation",
    type: "keyof entranceAnimations",
    default: '"fadeIn"',
    description: "Controls the entrance animation of the navbar.",
  },
  {
    prop: "hoverAnimation",
    type: "keyof hoverAnimations",
    default: '"none"',
    description: "Controls the animation applied when hovering over the navbar.",
  },
];

 const usageCode = `import { Navbar } from "@/components/navbar";
<Navbar
  variant="light"
  size="default"
/>`;

const lightNavbarCode = `import { Navbar } from "@/components/navbar";

<Navbar variant="light" />`;

const darkNavbarCode = `import { Navbar } from "@/components/navbar";

<Navbar variant="dark" />`;

const primaryNavbarCode = `import { Navbar } from "@/components/navbar";

<Navbar variant="primary" />`;

const glassNavbarCode = `import { Navbar } from "@/components/navbar";

<Navbar variant="glass" />`;

  return (
    <div className="mx-auto max-w-4xl space-y-12 p-6">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">
          Navbar
        </h1>

        <p className="text-lg text-gray-600">
          A navigation bar component for displaying branding,
          navigation links, and actions.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          Usage
        </h2>

  <section className="space-y-4">
  <h2 className="text-2xl font-semibold">
    Usage
  </h2>

  <div className="space-y-6">
    <h2 className="text-lg font-semibold"> Light navbar</h2>
      <ComponentDemo code={lightNavbarCode}>
      <Navbar variant="light" />
      </ComponentDemo>
<h2 className="text-lg font-semibold"> Dark navbar</h2>
      <ComponentDemo code={darkNavbarCode}>
      <Navbar variant="dark" />
      </ComponentDemo>
<h2 className="text-lg font-semibold"> Primary navbar</h2>
      <ComponentDemo code={primaryNavbarCode}>
      <Navbar variant="primary" />
      </ComponentDemo>
<h2 className="text-lg font-semibold"> Glassy navbar</h2>
      <ComponentDemo code={glassNavbarCode}>
      <Navbar variant="glass" />
      </ComponentDemo>
  </div>
</section>
      </section>

    <section className="space-y-4">
  <h2 className="text-2xl font-semibold">
    API Reference
  </h2>

  <PropsTable data={propsData} />
</section>

    </div>
  );
};

export default NavbarPage;