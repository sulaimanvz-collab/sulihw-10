import { useState } from "react";
import Modal from "./components/Modal/Modal";

const App = () => {
  const [showModal, setShowModal] = useState(false);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Homework 58</h1>

      <button className="btn btn-primary" onClick={openModal}>
        Open Modal
      </button>

      <Modal
        show={showModal}
        title="Some kinda modal title"
        onClose={closeModal}
        buttons={[
          {
            type: "success",
            label: "Continue",
            onClick: () => alert("Continue clicked"),
          },
          {
            type: "danger",
            label: "Close",
            onClick: closeModal,
          },
        ]}
      ></Modal>
    </div>
  );
};

export default App;
