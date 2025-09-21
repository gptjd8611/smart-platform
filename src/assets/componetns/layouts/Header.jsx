import mic from "@/assets/images/mic.svg";
import alert from "@/assets/images/alert.svg";
import profile from "@/assets/images/profil.png";
import { NavLink } from "react-router-dom";
import { useState } from "react";
import Modal from "../popup/Modal";
import VoiceModal from "../VoiceModal";

function Header() {
  //모달
  const [isOpen, setIsOpen] = useState(false);
  // 음성 모달
  const [isVoiceOpen, setIsVoiceOpen] = useState(false);

  return (
    <div className="header">
      {/* 음성 모달 */}
      {isVoiceOpen && <VoiceModal onClose={() => setIsVoiceOpen(false)} />}

      <Modal
        showButtons={false}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
      >
        <span className="chk-ico alert">
          <i className="ri-alert-fill danger"></i>
        </span>
        <p className="b-tit bold mb-10">긴급호출 준비중입니다...</p>
      </Modal>
      <div className="container">
        <div className="header-inner ">
          <div className="header-profile">
            <div className="img-box">
              <img src={profile} alt="" />
            </div>
            <p className="txt">안녕하세요! 좋은 아침입니다.</p>
            <p className="name">김영희님</p>
          </div>
          <div className="header-nav">
            <ul className="header-nav-lists">
              <li>
                {" "}
                <NavLink
                  to="/"
                  className={({ isActive }) => (isActive ? "active" : "")}
                  end
                >
                  Health
                </NavLink>
              </li>
              <li>
                {" "}
                <NavLink
                  to="/smartHome"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Smart home & Robot
                </NavLink>
              </li>
              <li>
                {" "}
                <NavLink
                  to="/community"
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  Community
                </NavLink>
              </li>
            </ul>
          </div>
          <div className="header-util">
            <div className="header-util-left">
              <p className="weather">
                24°C <strong> 09:32 AM</strong>
              </p>
              <p className="date">2025년 7월 29일 (화)</p>
            </div>
            <div className="header-util-right">
              <button
                type={"button"}
                className="mic flex-center"
                onClick={() => setIsVoiceOpen(true)}
              >
                <i className="ri-mic-fill"></i>
              </button>
              <button
                type={"button"}
                className="emergency flex-center"
                onClick={() => {
                  setIsOpen(true);
                }}
              >
                <i className="ri-alarm-warning-fill"></i>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
export default Header;
