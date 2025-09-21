import Header from "../componetns/layouts/Header";
import Toggle from "../componetns/Toggle";
import Range from "../componetns/Range";
import Card from "../componetns/Card";
import Button from "../componetns/Button";
import breakfast from "@/assets/images/breakfast.png";
import lunch from "@/assets/images/lunch.png";
import dinner from "@/assets/images/dinner.png";
import device1 from "@/assets/images/device1.png";
import device2 from "@/assets/images/device2.png";
import device3 from "@/assets/images/device3.png";
import door from "@/assets/images/door.png";
import door2 from "@/assets/images/door2.png";
import map from "@/assets/images/map.png";
import ai from "@/assets/images/ai.svg";
import lock from "@/assets/images/lock.svg";
import unlock from "@/assets/images/unlock.svg";
import { useState } from "react";
import Modal from "../componetns/popup/Modal";
import Toast from "../componetns/popup/Toast";
import AiBanner from "../componetns/AiBanner";

const smartHome = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const handleToastClick = (msg) => {
    setToastMessage(msg); // 토스트 메시지 변경
    setToastOpen(true); // 토스트 열기
  };

  const handleToggleChange = (isOn) => {
    if (isOn) {
      setToastMessage("취침모드가 활성화되었습니다.");
      setToastOpen(true);
    } else {
      setToastMessage("외출모드가 활성화되었습니다.");
      setToastOpen(true);
    }
  };
  const handleToggleDoorChange = (isOn, device) => {
    if (isOn) {
      setToastMessage(`${device} 도어락이 잠겼습니다.`);
      setToastOpen(true);
    } else {
      setToastMessage(`${device} 도어락이 열렸습니다.`);
      setToastOpen(true);
    }
  };

  return (
    <div>
      <Header></Header>
      <Toast
        toastOpen={toastOpen}
        message={toastMessage}
        onClose={() => setToastOpen(false)}
      ></Toast>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <span className="chk-ico">
          <i className="ri-check-line"></i>
        </span>
        <p className="b-tit bold mb-10">취침모드로 전환되었습니다.</p>
      </Modal>
      <section className="section">
        <div className="container">
          <div className="card-container">
            <Card flex={2} title="실내 환경 제어">
              <div className="flex-space mt-20">
                <div className="wid-50">
                  <div className="flex-space-center">
                    <div className="box-inner flex-space-center wid-50">
                      <p className="b-tit">
                        <i className="ri-windy-line col mr-10"></i>공기질
                      </p>
                      <p className="val">
                        {" "}
                        <span className="unit"> PM</span>2.5{" "}
                        <span className="ml-10 badge red">나쁨</span>
                      </p>
                    </div>
                    <Toggle
                      defaultOn={false}
                      big={true}
                      labels={["취침모드", "외출모드"]}
                      onChange={handleToggleChange}
                    />
                  </div>
                  <ul className="card-box flex-space control">
                    <li className="box-inner mt-20">
                      <i className="icon ri-temp-cold-fill"></i>
                      <span className="badge green">적정</span>
                      <div className="box">
                        <p className="b-tit mb-10">온도</p>
                        <p className="value mb-40">
                          26 <span className="unit">°C </span>
                        </p>
                      </div>
                      <div className="flex-box">
                        <button type={"button"} className="plus">
                          <i className="ri-add-line"></i>
                        </button>
                        <button type={"button"} className="plus">
                          <i className="ri-subtract-line"></i>
                        </button>
                      </div>
                    </li>
                    <li className="box-inner mt-20">
                      <i className="icon ri-contrast-drop-2-fill"></i>
                      <span className="badge green">적정</span>
                      <div className="box">
                        <p className="b-tit mb-10">습도</p>
                        <p className="value mb-40">
                          26 <span className="unit">% </span>
                        </p>
                      </div>
                      <Range></Range>
                    </li>
                    <li className="box-inner mt-20">
                      <i className="icon ri-lightbulb-fill"></i>
                      <span className="badge orange">밝음</span>
                      <div className="box">
                        <p className="b-tit  mb-10">조명</p>
                        <p className="value mb-40">
                          26 <span className="unit">% </span>
                        </p>
                      </div>
                      <Range></Range>
                    </li>
                  </ul>
                </div>
                <div className="wid-50">
                  <div className="flex-space-center mb-10">
                    <p className="b-tit">
                      Device Connected <strong className="bold col">3</strong>
                    </p>
                    <Button size={"sm"}>전체 목록 보기</Button>
                  </div>
                  <ul className="card-box flex-space mb-10">
                    <li className="box-inner smart">
                      <Toggle defaultOn={false} />
                      <div className="img">
                        <img src={device1} alt="" />
                      </div>
                      <p className="tit ">Air purifier</p>
                    </li>
                    <li className="box-inner smart">
                      <Toggle defaultOn={true} />

                      <div className="img">
                        <img src={device2} alt="" />
                      </div>
                      <p className="tit ">Robot vacuum cleaner</p>
                    </li>
                    <li className="box-inner smart">
                      <Toggle defaultOn={false} />

                      <div className="img">
                        <img src={device3} alt="" />
                      </div>
                      <p className="tit ">CLOVA Clock+3</p>
                    </li>
                  </ul>
                  <AiBanner desc="   지난주 대비 전력 사용 15% 증가,외출 모드 자동 활성화 권장"></AiBanner>
                </div>
              </div>
            </Card>
          </div>
          <div className="card-container ">
            <Card flex={1} title="도어락">
              <p className="b-tit mt-20 bold">
                Door Lock <strong className="bold col">2</strong>
              </p>
              <div className="card-box door mt-20 flex-space">
                <div className="box-inner shd wid-50">
                  <div className="img">
                    <img className="w-auto" src={door} alt="" />
                  </div>
                  <Toggle
                    defaultOn={false}
                    big={true}
                    onIcon={<i className="ri-lock-fill"></i>}
                    offIcon={<i className="ri-lock-unlock-fill"></i>}
                    onChange={(isOn) =>
                      handleToggleDoorChange(isOn, "Front Door Lock")
                    }
                  />
                  <p className="title bold">Front Door Lock</p>
                  <p className="value mb-10">
                    89<span className="unit">%</span>
                  </p>
                  <div className="battery-box">
                    <span className="battery-box-level"></span>
                    <span className="battery-box-level"></span>
                    <span className="battery-box-level"></span>
                    <span className="battery-box-level"></span>
                    <span className="battery-box-level"></span>
                    <span className="battery-box-level"></span>
                    <span className="battery-box-level"></span>
                    <span className="battery-box-level"></span>
                  </div>
                </div>
                <div className="box-inner shd wid-50">
                  <div className="img">
                    <img className="w-auto" src={door2} alt="" />
                  </div>
                  <Toggle
                    defaultOn={true}
                    big={true}
                    onIcon={<i className="ri-lock-fill"></i>}
                    offIcon={<i className="ri-lock-unlock-fill"></i>}
                    onChange={(isOn) =>
                      handleToggleDoorChange(isOn, "Backyard Door Lock")
                    }
                  />
                  <p className="title bold">Backyard Door Lock</p>
                  <p className="value mb-10">
                    30<span className="unit">%</span>
                  </p>
                  <div className="battery-box">
                    <span className="battery-box-level red"></span>
                    <span className="battery-box-level red"></span>
                    <span className="battery-box-level red"></span>
                  </div>
                </div>
              </div>
            </Card>
            <Card flex={1} title="로봇 서비스">
              <div className="robot-box">
                <div className="map">
                  <button type={"button"} className="full">
                    <i class="ri-fullscreen-line"></i>
                  </button>
                  <img src={map} alt="" />
                </div>
                <div className="box-inner ">
                  <p className="val bold col mb-20">배달 로봇</p>
                  <select className="select">
                    <option value="" selected>
                      카페 Blang
                    </option>
                    <option value="">카페 마당 </option>
                  </select>{" "}
                  <select className="select">
                    <option value="" selected>
                      아메리카노
                    </option>
                    <option value="">카페라떼</option>
                    <option value="">카푸치노</option>
                  </select>
                  <Button
                    type={"primary"}
                    onClick={() =>
                      handleToastClick(
                        "배달 로봇이 출발했습니다. 약 10분 후 도착 예정입니다"
                      )
                    }
                  >
                    배달 로봇 호출
                  </Button>
                </div>
                {/* <p className="b-tit mt-40 ">호출 상태</p>
              <div className="box-inner shd robot  mt-10">
                <div className="flex-space">
                  <div className="txt-box">
                    <p className="tit bold ">배달 로봇 A</p>
                    <p className="desc">
                      <span className="badge green mr-10">이동 중</span>(3분 후
                      도착 예정)
                    </p>
                    <p className="s-tit">
                      현재 위치 :{" "}
                      <span className="col bold">복도 A-3 구역 </span>{" "}
                    </p>
                  </div>
                </div>
              </div> */}
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
export default smartHome;
