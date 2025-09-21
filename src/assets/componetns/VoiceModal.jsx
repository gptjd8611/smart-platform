import React, {useEffect, useState} from "react";
import ReactDOM from "react-dom";

const VoiceModal = ({ size = 60, onClick,onClose }) => {
    const [active, setActive] = useState(false);

        const handleClick = () => {
            setActive(!active);
            if (onClick) onClick(!active);
        };


    return ReactDOM.createPortal(
        <div className="modal-overlay voice" onClick={onClose}>
            <div className="flex-column">
            <p className="value">음성 대기중...</p>
                <div
                    className={`voice-button ${active ? "active" : ""}`}
                    style={{ width: size, height: size }}
                    onClick={handleClick}
                >
                    <div className="voice-icon">
                        <div className="bar"></div>
                        <div className="bar"></div>
                        <div className="bar"></div>
                        <div className="bar"></div>
                        <div className="bar"></div>
                    </div>
                    <span className="ripple"></span>
                    <span className="ripple"></span>
                    <span className="ripple"></span>
                </div>
            <p className="desc">명령어를 말씀해 주세요.</p>
            </div>
        </div>,
        document.body
    );
};

export default VoiceModal;
