import React from "react";

interface Props extends React.PropsWithChildren {
  type: "primary" | "success" | "danger" | "warning";
  onDismiss?: React.MouseEventHandler;
}

const Alert: React.FC<Props> = ({ type, onDismiss, children }) => {
  return (
    <div
      className={`
        alert
        alert-${type}
        d-flex
        justify-content-between
        align-items-center
      `}
    >
      <div>{children}</div>

      {onDismiss && (
        <button className="btn btn-sm btn-light" onClick={onDismiss}>
          Close
        </button>
      )}
    </div>
  );
};

export default Alert;
