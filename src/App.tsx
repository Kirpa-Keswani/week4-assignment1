import { useState } from "react";
import Modal from "../playground/Modal";
import Tabs from "../playground/Tabs";
import Disclosure from "../playground/Disclosure";

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const tabs = [
    {
      id: "overview",
      label: "Overview",
      content: <p>This is the overview tab.</p>,
    },
    {
      id: "details",
      label: "Details",
      content: <p>This is the details tab.</p>,
    },
    {
      id: "features",
      label: "Features",
      content: <p>This is the features tab.</p>,
    },
  ];

  return (
    <main style={{ padding: "40px", fontFamily: "Arial" }}>
      <h1>Accessible Components Playground</h1>

      <section style={{ marginTop: "30px" }}>
        <h2>Modal</h2>

        <button type="button" onClick={() => setIsModalOpen(true)}>
          Open Modal
        </button>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Example Modal"
        >
          <p>This modal can be closed with the Escape key.</p>
        </Modal>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>Tabs</h2>
        <Tabs tabs={tabs} />
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>Disclosure</h2>

        <Disclosure title="Show more information">
          <p>This content can be expanded and collapsed.</p>
        </Disclosure>
      </section>
    </main>
  );
}

export default App;