// Toast.js
import React, { useEffect } from "react";
import ReactDOM from "react-dom";
import Modal from "./Modal";

const Toast = ({ toastOpen, message, duration = 3000, onClose }) => {
    useEffect(() => {
        if (!toastOpen) return;

        const timer = setTimeout(() => {
            onClose(); // ✅ 부모로부터 받은 onClose 호출
        }, duration);

        return () => clearTimeout(timer);
    }, [toastOpen, duration, onClose]);

    if (!toastOpen) return null;

    return ReactDOM.createPortal(
        <div className="toast">
          {message}
        </div>,
        document.body
    );
};

export default Toast;
