import Backdrop from "../Backdrop/Backdrop";
import type { ModalButton } from "../../types";

interface Props extends React.PropsWithChildren {
  show: boolean;
  title: string;
  onClose: React.MouseEventHandler;
  buttons?: ModalButton[];
}

const Modal: React.FC<Props> = ({
  show,
  title,
  onClose,
  children,
  buttons = [],
}) => {
  return (
    <>
      <Backdrop show={show} onClick={onClose} />

      <div className="modal show" style={{ display: show ? "block" : "none" }}>
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5">{title}</h1>

              <button type="button" className="btn-close" onClick={onClose} />
            </div>

            <div className="modal-body">{children}</div>

            <div className="modal-footer">
              {buttons.map((button, index) => (
                <button
                  key={index}
                  className={`btn btn-${button.type}`}
                  onClick={button.onClick}
                >
                  {button.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Modal;
