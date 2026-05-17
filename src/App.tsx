import { useState } from "react";
import Modal from "./components/Modal/Modal";
import Alert from "./components/Alert/Alert";

const App = () => {
  const [showModal, setShowModal] = useState(false);
  const [showAlert, setShowAlert] = useState(false);

  const openModal = () => {
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
  };

  return (
    <div className="container mt-5">
      <h1 className="mb-4">Homework 58</h1>

      <div className="mb-4">
        <Alert type="primary">This is primary alert</Alert>

        <Alert type="success">This is success alert</Alert>

        <Alert type="warning" onDismiss={() => alert("Warning closed")}>
          This is warning alert
        </Alert>

        <Alert type="danger" onDismiss={() => alert("Danger closed")}>
          This is danger alert
        </Alert>
      </div>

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
