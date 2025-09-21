import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import Button from "@/assets/componetns/Button";

const LayerPopup = ({
  layerPopupOpen,
  buttonTxt = "확인",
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

  if (!layerPopupOpen) return null; // 열려있지 않으면 null

  return ReactDOM.createPortal(
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content layer" onClick={(e) => e.stopPropagation()}>
        {children}

        {showButtons && (
          <div className="btn-box mt-20">
            <Button type={"primary"} size={"sm"} onClick={onConfirm || onClose}>
              {buttonTxt}
            </Button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

export default LayerPopup;
