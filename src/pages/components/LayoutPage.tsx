import Layout from "@/components/Layout/layout";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const LayoutPage = () => {
  const basicLayoutCode = `import Layout from "@/components/Layout/Layout";

<Layout>
  <Layout.Header>
    Header
  </Layout.Header>

  <Layout.Main>
    Main Content
  </Layout.Main>
</Layout>`;

  const sidebarLayoutCode = `import Layout from "@/components/Layout/Layout";

<Layout>
  <Layout.Header>
    Header
  </Layout.Header>

  <Layout.Body>
    <Layout.Sidebar>
      Sidebar
    </Layout.Sidebar>

    <Layout.Main>
      Main Content
    </Layout.Main>
  </Layout.Body>
</Layout>`;

  const dashboardLayoutCode = `import Layout from "@/components/Layout/Layout";

<Layout>
  <Layout.Header>
    Dashboard
  </Layout.Header>

  <Layout.Body>
    <Layout.Sidebar>
      Navigation
    </Layout.Sidebar>

    <Layout.Main>
      Dashboard Content
    </Layout.Main>
  </Layout.Body>
</Layout>`;

  const propsData = [
    {
      prop: "children",
      type: "React.ReactNode",
      default: "—",
      description: "Content rendered inside the layout.",
    },
    {
      prop: "className",
      type: "string",
      default: "—",
      description: "Additional CSS classes used to customize the layout.",
    },
    {
      prop: "Layout.Header",
      type: "React component",
      default: "—",
      description: "Provides a header section for the layout.",
    },
    {
      prop: "Layout.Body",
      type: "React component",
      default: "—",
      description: "Provides the main horizontal structure of the layout.",
    },
    {
      prop: "Layout.Sidebar",
      type: "React component",
      default: "—",
      description: "Provides a sidebar section.",
    },
    {
      prop: "Layout.Main",
      type: "React component",
      default: "—",
      description: "Provides the primary content area.",
    },
  ];

  return (
    <div className="mx-auto max-w-4xl space-y-12 p-6">
      {/* Header */}
      <header className="space-y-3">
        <h1 className="text-4xl font-bold tracking-tight">
          Layout
        </h1>

        <p className="max-w-2xl text-lg leading-relaxed text-gray-600">
          A flexible layout system for organizing headers,
          sidebars, and main content areas.
        </p>
      </header>

      {/* Examples */}
      <section className="space-y-8">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">
            Examples
          </h2>

          <p className="text-sm text-gray-500">
            Explore common page structures using the Layout
            component.
          </p>
        </div>

        {/* Basic Layout */}
        <div className="space-y-3">
          <div>
            <h3 className="text-lg font-medium">
              Basic Layout
            </h3>

            <p className="text-sm text-gray-500">
              A simple header and main content structure.
            </p>
          </div>

          <ComponentDemo code={basicLayoutCode}>
            <Layout className="min-h-0 p-0">
              <Layout.Header>
                <span className="font-medium">
                  Header
                </span>
              </Layout.Header>

              <Layout.Main>
                <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                  <p className="text-sm font-medium text-gray-500">
                    Main Content
                  </p>

                  <h4 className="mt-2 text-xl font-semibold">
                    Welcome to your page
                  </h4>

                  <p className="mt-2 text-sm text-gray-500">
                    Place your primary content inside the main
                    section.
                  </p>
                </div>
              </Layout.Main>
            </Layout>
          </ComponentDemo>
        </div>

        {/* Sidebar Layout */}
        <div className="space-y-3">
          <div>
            <h3 className="text-lg font-medium">
              Sidebar Layout
            </h3>

            <p className="text-sm text-gray-500">
              A common structure for dashboards and admin pages.
            </p>
          </div>

          <ComponentDemo code={sidebarLayoutCode}>
            <Layout className="min-h-0 p-0">
              <Layout.Header>
                <span className="font-medium">
                  Dashboard
                </span>
              </Layout.Header>

              <Layout.Body>
                <Layout.Sidebar>
                  <nav className="space-y-1 text-sm">
                    <div className="rounded-lg bg-gray-100 px-3 py-2 font-medium dark:text-gray-600">
                      Overview
                    </div>

                    <div className="rounded-lg px-3 py-2 text-gray-900 dark:text-gray-50 dark:text-gray-50">
                      Analytics
                    </div>

                    <div className="rounded-lg px-3 py-2 text-gray-900 dark:text-gray-50 dark:text-gray-50">
                      Settings
                    </div>
                  </nav>
                </Layout.Sidebar>

                <Layout.Main>
                  <div className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                    <p className="text-sm text-gray-500">
                      Main Content
                    </p>

                    <h4 className="mt-2 text-xl font-semibold">
                      Overview
                    </h4>

                    <p className="mt-2 text-sm text-gray-500">
                      Combine a sidebar with a flexible main
                      content area.
                    </p>
                  </div>
                </Layout.Main>
              </Layout.Body>
            </Layout>
          </ComponentDemo>
        </div>

        {/* Dashboard Layout */}
        <div className="space-y-3">
          <div>
            <h3 className="text-lg font-medium">
              Dashboard Layout
            </h3>

            <p className="text-sm text-gray-500">
              A complete dashboard structure with navigation
              and content cards.
            </p>
          </div>

          <ComponentDemo code={dashboardLayoutCode}>
            <Layout className="min-h-0 p-0">
              <Layout.Header>
                <span className="font-semibold">
                  Dashboard
                </span>
              </Layout.Header>

              <Layout.Body>
                <Layout.Sidebar>
                  <nav className="space-y-1 text-sm">
                    <div className="rounded-lg bg-gray-100 px-3 py-2 font-medium dark:text-gray-600">
                      Overview
                    </div>

                    <div className="rounded-lg px-3 py-2 text-gray-900 dark:text-gray-50">
                      Users
                    </div>

                    <div className="rounded-lg px-3 py-2 text-gray-900 dark:text-gray-50">
                      Settings
                    </div>
                  </nav>
                </Layout.Sidebar>

                <Layout.Main>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                        Users
                      </p>

                      <p className="mt-2 text-2xl font-semibold">
                        1,240
                      </p>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                        Revenue
                      </p>

                      <p className="mt-2 text-2xl font-semibold">
                        $8.4K
                      </p>
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
                      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
                        Orders
                      </p>

                      <p className="mt-2 text-2xl font-semibold">
                        324
                      </p>
                    </div>
                  </div>
                </Layout.Main>
              </Layout.Body>
            </Layout>
          </ComponentDemo>
        </div>
      </section>

      {/* API Reference */}
      <section className="space-y-4">
        <div className="space-y-2">
          <h2 className="text-2xl font-semibold">
            API Reference
          </h2>

          <p className="text-sm text-gray-500">
            Components and props available in the Layout system.
          </p>
        </div>

        <PropsTable data={propsData} />
      </section>
    </div>
  );
};

export default LayoutPage;