import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import Button from "@/assets/componetns/Button";

const Modal = ({
  isOpen,
  onClose,
  children,
  showButtons = true,
  onConfirm,
}) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, [onClose]);

  if (!isOpen) return null; // 열려있지 않으면 null

  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {children}

        {showButtons && (
          <div className="btn-box mt-30">
            <Button type={"secondary"} size={"sm"} onClick={onClose}>
              취소
            </Button>
            <Button type={"primary"} size={"sm"} onClick={onConfirm || onClose}>
              확인
            </Button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

export default Modal;
