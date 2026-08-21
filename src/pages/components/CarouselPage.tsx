import Carousel from "@/components/Carousel/Carousel";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const CarouselPage = () => {
  const usageCode = `import Carousel from "@/components/Carousel/Carousel";

<Carousel>
  <div>Slide 1</div>
  <div>Slide 2</div>
  <div>Slide 3</div>
</Carousel>`;

  const propsData = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "—",
      description: "Content displayed as individual carousel slides.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-12 p-6">
      <header className="space-y-2">
        <h1 className="text-4xl font-bold tracking-tight">
          Carousel
        </h1>

        <p className="text-lg text-gray-600">
          A component for displaying and navigating through
          multiple items or slides.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">
          Usage
        </h2>

        <ComponentDemo code={usageCode}>
          <Carousel>
  <img
    src="https://images.unsplash.com/photo-1500534623283-312aade485b7"
    alt="Mountain landscape"
    className="h-64 w-full object-cover"
  />

  <img
    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
    alt="Beach landscape"
    className="h-64 w-full object-cover"
  />

  <img
    src="https://images.unsplash.com/photo-1470770841072-f978cf4d019e"
    alt="Nature landscape"
    className="h-64 w-full object-cover"
  />
</Carousel>
        </ComponentDemo>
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

export default CarouselPage;