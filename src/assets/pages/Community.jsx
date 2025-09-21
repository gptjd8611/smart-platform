import { useState } from "react";
import Header from "../componetns/layouts/Header";
import Card from "../componetns/Card";
import Button from "../componetns/Button";
import Modal from "../componetns/popup/Modal";
import Toast from "../componetns/popup/Toast";

import ai from "@/assets/images/ai.svg";
import class1 from "@/assets/images/class1.png";
import class2 from "@/assets/images/class2.png";
import class3 from "@/assets/images/class3.png";
import LayerPopup from "../componetns/popup/LayerPopup";
import AiBanner from "../componetns/AiBanner";

const programData = [
  {
    img: class1,
    title: "빈야사 요가",
    time: "11:00 ~ 12:30",
    remaining: 2,
    total: 10,
  },
  {
    img: class2,
    title: "쉬운 행복 드로잉",
    time: "15:00 ~ 16:30",
    remaining: 6,
    total: 10,
  },
  {
    img: class3,
    title: "실버 아쿠아",
    time: "09:00 ~ 10:00",
    remaining: 1,
    total: 9,
  },
];
const Community = () => {
  const [activeTab, setActiveTab] = useState("tab1");
  const [activeTab2, setActiveTab2] = useState("tab3");

  //toast
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const handleToastClick = (msg) => {
    setToastMessage(msg); // 토스트 메시지 변경
    setToastOpen(true); // 토스트 열기
  };

  //모달
  const [isOpen, setIsOpen] = useState(false);
  const [confirmMessage, setConfirmtMessage] = useState("");
  const [confirmDesc, setConfirmtDesc] = useState("");
  const handleModalClick = (msg, desc = "") => {
    setConfirmtMessage(msg); // 모달 메시지 변경
    setConfirmtDesc(desc); // 모달 메시지 변경
    setIsOpen(true); // 모달 열기
  };

  //시설예약
  // 선택 값 관리
  const [selectedPlace, setSelectedPlace] = useState("");
  const [selectedDay, setSelectedDay] = useState("");
  const [selectedTime, setSelectedTime] = useState("");

  const [selectedHealthDay, setSelectedHealthDay] = useState("");
  const [selectedHealthTime, setSelectedHealthTime] = useState("");
  // 검진예약용 데이터
  const reserveDays = [
    { label: "오늘", date: "08/27" },
    { label: "내일", date: "08/28" },
    { label: "이번 주말", date: "08/31" },
    { label: "다음 주", date: "09/02" },
  ];

  const reserveTimes = ["12:30", "13:00", "13:30", "14:00"];

  // 옵션 데이터
  const placeOptions = ["회의실", "라운지", "스크린 골프", "공예실"];
  const dayOptions = [
    { label: "오늘", date: "(08/27)" },
    { label: "내일", date: "(08/28)" },
    { label: "이번 주말", date: "(08/31)" },
    { label: "다음 주", date: "(09/02)" },
  ];
  const timeOptions = ["12:30", "13:00", "13:30", "14:00"];

  // 시설 예약하기 클릭
  const handleReserve = () => {
    if (!selectedPlace || !selectedDay || !selectedTime) {
      handleModalClick("모든 항목을 선택해주세요."); // 필수값 확인
      return;
    }
    handleModalClick(
      `${selectedPlace}, ${selectedDay}, ${selectedTime}  `,
      `예약하시겠습니까?`
    );
  };

  //검진예약하기 클릭
  const handleHealthReserve = () => {
    if (!selectedHealthDay || !selectedHealthTime) {
      handleModalClick("날짜와 시간을 모두 선택해주세요.");
      return;
    }
    handleModalClick(
      ` ${selectedHealthDay}, ${selectedHealthTime} 예약하시겠습니까?`
    );
  };

  //class 예약
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (index) => {
    setActiveIndex(index === activeIndex ? null : index); // 클릭 시 토글
  };
  const [layerPopupOpen, setLayerPopupOpen] = useState(false);

  const applyProgram = () => {
    if (activeIndex === null) {
      // 선택 안 했을 때
      handleModalClick("프로그램을 선택해주세요.");
    } else {
      // 선택했을 때
      handleModalClick(
        `${programData[activeIndex]?.title} 클래스`,
        `${programData[activeIndex]?.time} 신청하시겠습니까? `
      );
    }
  };
  return (
    <div>
      <LayerPopup
        layerPopupOpen={layerPopupOpen}
        onClose={() => setLayerPopupOpen(false)}
      >
        <p className="title bold mb-30 ">이번 주 일정 안내</p>
        <div className="box-inner">
          <dl className="reserve-lists popup">
            <dd className="tit">
              <p>
                <i className="ri-calendar-event-fill col mr-10 "></i>
                <span className="s-tit">월</span>
                <span className=" col ml-20"> 10:00</span>
                <strong className="tit"> 건강 검진 예약 </strong>{" "}
              </p>
            </dd>
            <dd className="tit">
              <p>
                <i className="ri-calendar-event-fill col mr-10 "></i>
                <span className="s-tit">화</span>
                <span className=" col ml-20"> 13:00</span>{" "}
                <strong className="tit">요가 클래스 참여 </strong>
              </p>
            </dd>
            <dd className="tit">
              <p>
                <i className="ri-calendar-event-fill col mr-10 "></i>
                <span className="s-tit">수</span>
                <span className=" col ml-20"> 11:00</span>{" "}
                <strong className="tit">정기 진료 (내과)</strong>{" "}
              </p>
            </dd>
            <dd className="tit">
              <p>
                <i className="ri-calendar-event-fill col mr-10 "></i>
                <span className="s-tit">목</span>
                <span className=" col ml-20"> 15:00</span>
                <strong className="tit">취미 활동 (그림 교실) </strong>{" "}
              </p>
            </dd>
            <dd className="tit">
              <p>
                <i className="ri-calendar-event-fill col mr-10 "></i>
                <span className="s-tit">금</span>
                <span className=" col ml-20"> 10:00</span>{" "}
                <strong className="tit">약 복용 리마인드 (혈압약) </strong>{" "}
              </p>
            </dd>
            <dd className="tit">
              <p>
                <i className="ri-calendar-event-fill col mr-10 "></i>
                <span className="s-tit">토</span>
                <span className=" col ml-20"> 13:00</span>{" "}
                <strong className="tit">가족 방문 예정 </strong>{" "}
              </p>
            </dd>
            <dd className="tit">
              <p>
                <i className="ri-calendar-event-fill col mr-10 "></i>
                <span className="s-tit">일</span>
                <span className=" col ml-20"> </span>{" "}
                <strong className="tit">특별 일정 없음 </strong>{" "}
              </p>
            </dd>
          </dl>
        </div>
      </LayerPopup>
      <Toast
        toastOpen={toastOpen}
        message={toastMessage}
        onClose={() => setToastOpen(false)}
      />
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <span className="chk-ico">
          <i className="ri-check-line"></i>
        </span>
        <p className="b-tit bold mb-10">{confirmMessage}</p>
        <div className="desc">{confirmDesc}</div>
      </Modal>

      <Header></Header>
      <section className="section">
        <div className="container">
          <div className="card-container ">
            <Card flex={1.5} title="예약하기">
              <div className="tab-list mt-20">
                <div
                  className={`tab-list-item ${
                    activeTab === "tab1" ? "on" : ""
                  }`}
                  onClick={() => setActiveTab("tab1")}
                >
                  프로그램 신청
                </div>

                <div
                  className={`tab-list-item ${
                    activeTab === "tab2" ? "on" : ""
                  }`}
                  onClick={() => setActiveTab("tab2")}
                >
                  시설 예약
                </div>
              </div>
              {activeTab === "tab1" && (
                <div className="tab-box">
                  <div className="mt-20">
                    <AiBanner
                      desc="오늘 8월 17일 예정된 09:00 비대면 진료 이후
                    참여 가능한 클래스를 최근 건강·진료 데이터 기반으로
                    추천드립니다."
                    ></AiBanner>
                  </div>
                  <ul className="program-lists flex-space">
                    {programData.map((item, index) => (
                      <li
                        key={index}
                        className={activeIndex === index ? "active" : ""}
                        onClick={() => handleClick(index)}
                      >
                        <div className="img">
                          <img src={item.img} alt={item.title} />
                        </div>
                        <p className="tit bold">{item.title}</p>
                        <p className="b-tit col">{item.time}</p>
                        <p className="s-tit">
                          잔여{" "}
                          <span className="col bold">{item.remaining}</span>/
                          {item.total}석
                        </p>
                      </li>
                    ))}
                  </ul>
                  <div className="btn-box mt-30">
                    <Button type={"primary"} onClick={applyProgram}>
                      신청하기
                    </Button>
                  </div>
                </div>
              )}
              {activeTab === "tab2" && (
                <div className="tab-box">
                  <div className="select-box mt-20">
                    <select
                      className="select"
                      value={selectedPlace}
                      onChange={(e) => setSelectedPlace(e.target.value)}
                    >
                      <option value="">장소 선택</option>
                      {placeOptions.map((place, idx) => (
                        <option key={idx} value={place}>
                          {place}
                        </option>
                      ))}
                    </select>
                  </div>
                  {/* 날짜 선택 */}
                  <p className="b-tit mt-20">예약 가능한 날짜</p>
                  <div className="reserve-btn-box">
                    {dayOptions.map((day, idx) => (
                      <button
                        key={idx}
                        className={`day ${
                          selectedDay === `${day.label} ${day.date}`
                            ? "active"
                            : ""
                        }`}
                        onClick={() =>
                          setSelectedDay(`${day.label} ${day.date}`)
                        }
                      >
                        <strong>{day.label}</strong>
                        <span>{day.date}</span>
                      </button>
                    ))}
                  </div>

                  {/* 시간 선택 */}
                  <p className="b-tit mt-20">예약 가능한 시간</p>
                  <div className="reserve-btn-box">
                    {timeOptions.map((time, idx) => (
                      <button
                        key={idx}
                        className={`time ${
                          selectedTime === time ? "active" : ""
                        }`}
                        onClick={() => setSelectedTime(time)}
                      >
                        <span>{time}</span>
                      </button>
                    ))}
                  </div>

                  {/* 예약 버튼 */}
                  <div className="btn-box mt-30">
                    <Button type={"primary"} onClick={handleReserve}>
                      예약하기
                    </Button>
                  </div>
                </div>
              )}
            </Card>
            <Card flex={1.5} title="건강검진 센터 예약">
              <div className="tab-list mt-20">
                <div
                  className={`tab-list-item ${
                    activeTab2 === "tab4" ? "on" : ""
                  }`}
                  onClick={() => setActiveTab2("tab4")}
                >
                  검진 예약
                </div>
                <div
                  className={`tab-list-item ${
                    activeTab2 === "tab3" ? "on" : ""
                  }`}
                  onClick={() => setActiveTab2("tab3")}
                >
                  결과 조회
                </div>
              </div>

              {activeTab2 === "tab3" && (
                <div className="tab-box">
                  <p className="b-tit mt-30 mb-10">2025-07-01</p>
                  <AiBanner
                    desc="현재 혈압과 혈당 수치가 정상 범위를 약간 벗어나 있으므로, 향후 고혈압·당뇨병 위험을 관리할 필요가 있습니다.
꾸준한 저염식 식단과 규칙적인 가벼운 운동(하루 30분 걷기)이 권장됩니다.
체질량지수가 과체중 범위이므로, 체중을 2~3kg 감량하면 혈압과 혈당 조절에 도움이 될 수 있습니다."
                  ></AiBanner>

                  <div className="btn-box mt-20">
                    {" "}
                    <Button type={"button-border"}>결과 상세 보기</Button>
                  </div>
                  <p className="b-tit mt-30">사후 관리</p>
                  <div className="alert-bn mt-10">
                    <p className="b-tit bold danger">
                      <i className="ri-alert-fill red"></i>주의·위험 항목 1건
                    </p>
                    <div className="flex-space-center">
                      <p className="val mt-10">
                        권장 재검사: 10월 1일{" "}
                        <strong className="col ml-10">10:30</strong>
                      </p>
                      <Button
                        type={"primary"}
                        size={"sm"}
                        onClick={() => {
                          handleModalClick(
                            "10월 1일 10:30 재검사 예약하시겠습니까?"
                          );
                        }}
                      >
                        재검사 예약
                      </Button>
                    </div>
                  </div>
                  <div className="daily mt-30">
                    <p className="b-tit ">다음 일정</p>
                    <div className="flex-space-center ">
                      <p className="b-tit">
                        <i className="ri-calendar-event-fill col mr-10 "></i>
                        2025-09-15{" "}
                        <strong className="col bold">오전 9:00</strong>
                      </p>
                      <div className="btn-box ">
                        <Button type={"button-border-gr"} size={"sm"}>
                          변경
                        </Button>
                        <Button type={"secondary"} size={"sm"}>
                          취소
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
              {activeTab2 === "tab4" && (
                <div className="tab-box">
                  <p className="b-tit mt-20">예약 가능한 날짜</p>
                  <div className="reserve-btn-box">
                    {reserveDays.map((day, idx) => (
                      <button
                        key={idx}
                        className={`day ${
                          selectedHealthDay === `${day.label} ${day.date}`
                            ? "active"
                            : ""
                        }`}
                        onClick={() =>
                          setSelectedHealthDay(`${day.label} ${day.date}`)
                        }
                      >
                        <strong>{day.label}</strong>
                        <span>({day.date})</span>
                      </button>
                    ))}
                  </div>

                  <p className="b-tit mt-20">예약 가능한 시간</p>
                  <div className="reserve-btn-box">
                    {reserveTimes.map((time, idx) => (
                      <button
                        key={idx}
                        className={`time ${
                          selectedHealthTime === `${time}` ? "active" : ""
                        }`}
                        onClick={() => setSelectedHealthTime(time)}
                      >
                        <span>{time}</span>
                      </button>
                    ))}
                  </div>

                  <div className="btn-box mt-30">
                    <Button type="primary" onClick={handleHealthReserve}>
                      예약하기
                    </Button>
                    ㄴ{" "}
                  </div>
                </div>
              )}
            </Card>
          </div>
          <div className="card-container">
            <Card flex={1} title="오늘 일정">
              <div className="flex-space-center mt-30">
                <p className="b-tit ">오늘 예약된 일정 리스트</p>
                <Button
                  type={"button-border"}
                  size={"sm"}
                  onClick={() => {
                    setLayerPopupOpen(true);
                  }}
                >
                  이번 주 요약보기
                </Button>
              </div>
              <div className="box-inner mt-10">
                <dl className="reserve-lists">
                  <dd className="tit">
                    <p>
                      <span className=" col mr-10"> 11:00</span> 요가실{" "}
                    </p>
                    <Button
                      type={"button-border-gr"}
                      size={"sm"}
                      onClick={() => {
                        handleModalClick("요가실 예약을 취소하시겠습니까?");
                      }}
                    >
                      취소
                    </Button>
                  </dd>
                  <dd className="tit">
                    <p>
                      <span className=" col mr-10">14:00 </span> 자수 클래스
                    </p>
                    <Button
                      type={"button-border-gr"}
                      size={"sm"}
                      onClick={() => {
                        handleModalClick("자수 클래스 취소하시겠습니까?");
                      }}
                    >
                      취소
                    </Button>
                  </dd>
                  <dd className="tit">
                    <p>
                      <span className=" col mr-10">09:00 </span> 실버 아쿠아
                      클래스
                    </p>
                    <Button
                      type={"button-border-gr"}
                      size={"sm"}
                      onClick={() => {
                        handleModalClick("수영 클래스를 취소하시겠습니까?");
                      }}
                    >
                      취소
                    </Button>
                  </dd>
                </dl>
              </div>
              <p className="b-tit mt-30"> 일정 리마인드</p>
              <div className="flex-space mt-10 daily-remind">
                <div className="select-box ">
                  <select className="select">
                    <option value="">시간 선택</option>
                    <option value={"1시간 전"}>1시간 전</option>
                    <option value={"하루 전"}>하루 전</option>
                  </select>
                </div>
                <Button
                  type={"primary"}
                  onClick={() => {
                    handleToastClick("일정 리마인드가 등록되었습니다.");
                  }}
                >
                  {" "}
                  저장{" "}
                </Button>
              </div>
            </Card>

            <Card flex={2} title=" 공지 & 게시판">
              <div className="btn-top-right">
                <Button type={"btn-border"} size={"sm"}>
                  더보기<i className="ri-add-line"></i>{" "}
                </Button>
              </div>
              <div className="flex-space notice-box mt-30">
                <div className="box-inner notice shd ">
                  <ul className="ico-item-lists">
                    <li>
                      <span className="ico-box">
                        <i className="ri-notification-3-fill"></i>
                      </span>
                      <p className="b-tit ">가을 축제 행사</p>
                      <p className=" desc">2025.09.30~10.04</p>
                    </li>
                    <li>
                      <span className="ico-box">
                        <i className="ri-notification-3-fill"></i>
                      </span>
                      <p className="b-tit ">세대 내 소독</p>
                      <p className=" desc">2025.09.30~10.04</p>
                    </li>
                    <li>
                      <span className="ico-box">
                        <i className="ri-notification-3-fill"></i>
                      </span>
                      <p className="b-tit ">가스 점검 </p>
                      <p className=" desc">2025.09.30~10.04</p>
                    </li>
                  </ul>
                </div>
                <div className="box-inner notice shd ">
                  <ul className="write">
                    <li>
                      <strong className="writer">따뜻한 햇살</strong>
                      <span className="rank">1위</span>
                      <span className="type">자유 게시판</span>
                      <p className="b-tit">
                        캘리그라피를 제가 3년동안 배웠는데 재능기부 하고
                        싶습니다.
                      </p>
                      <p className="desc">
                        배우고 싶으신 분들은 댓글 달아주세요.
                      </p>
                    </li>
                    <li>
                      <strong className="writer">산이 좋아</strong>
                      <span className="rank">2위</span>
                      <span className="type">자유 게시판</span>
                      <p className="b-tit">
                        입주한지 얼마 되지 않았는데 친하게 지내요.
                      </p>
                      <p className="desc">댓글 달아주세요...</p>
                    </li>
                  </ul>
                  {/*<div className="btn-box mt-20">*/}
                  {/*    <Button  type={'button-border'}>+더보기</Button>*/}
                  {/*</div>*/}
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Community;
