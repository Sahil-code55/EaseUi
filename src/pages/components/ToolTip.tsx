import Tooltip from "../../components/ToolTip/Tooltip";
import ComponentDemo from "../ComponentsDemo";

const ToolTip = () => {

  const basicUsageCode = `
    import Tooltip from "../../components/ToolTip/Tooltip";

    <Tooltip content="Save the Changes" >
    <button className="rounded bg-black px-4 py-2 text-white">Save</button>
    </Tooltip>

    <Tooltip content="Delete the Changes" >
    <button className="rounded bg-black px-4 py-2 text-white">Delete</button>
    </Tooltip>

    <Tooltip content="Edit the Changes" >
    <button className="rounded bg-black px-4 py-2 text-white">Edit</button>
    </Tooltip>

    <Tooltip content="Restart the Process">
    <button className="rounded bg-black px-4 py-2 text-white">Restart</button>
    </Tooltip>
    `;

  return (
    // <div className="flex gap-10 p-10">
    //   <Tooltip content="Top tooltip" position="top">
    //     <button className="rounded bg-black px-4 py-2 text-white">
    //       Top
    //     </button>
    //   </Tooltip>

    //   <Tooltip content="Bottom tooltip" position="bottom">
    //     <button className="rounded bg-black px-4 py-2 text-white">
    //       Bottom
    //     </button>
    //   </Tooltip>

    //   <Tooltip content="Left tooltip" position="left">
    //     <button className="rounded bg-black px-4 py-2 text-white">
    //       Left
    //     </button>
    //   </Tooltip>

    //   <Tooltip content="Right tooltip" position="right">
    //     <button className="rounded bg-black px-4 py-2 text-white">
    //       Right
    //     </button>
    //   </Tooltip>
    // </div>
  
      <div className="max-w-4xl  mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Button
        </p>
        <p className="text-lg text-gray-600">
          Displays a button or a component that looks like a button.
        </p>
      </header>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Usage</h2>
        <ComponentDemo code={basicUsageCode}>
          <div className="flex gap-10 flex-wrap">
           
      <Tooltip content="Save the Changes" >
        <button className="rounded bg-black px-4 py-2 text-white">Save</button>
      </Tooltip>

      <Tooltip content="Delete the Changes" >
       <button className="rounded bg-black px-4 py-2 text-white">Delete</button>
      </Tooltip>

      <Tooltip content="Edit the Changes" >
        <button className="rounded bg-black px-4 py-2 text-white">Edit</button>
      </Tooltip>

      <Tooltip content="Restart the Process">
        <button className="rounded bg-black px-4 py-2 text-white">Restart</button>
      </Tooltip>
           
          
            
          </div>
        </ComponentDemo>
      </section>

      {/* <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section> */}
    </div>

  );
};

export default ToolTip;