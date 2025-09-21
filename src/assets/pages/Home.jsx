import Header from "../componetns/layouts/Header";
import Toggle from "../componetns/Toggle";
import Card from "../componetns/Card";
import Button from "../componetns/Button";
import breakfast from "@/assets/images/breakfast.png";
import lunch from "@/assets/images/lunch.png";
import dinner from "@/assets/images/dinner.png";
import breakfast2 from "@/assets/images/breakfast2.png";
import lunch2 from "@/assets/images/lunch2.png";
import dinner2 from "@/assets/images/dinner2.png";
import meal from "@/assets/images/sp-meal1.png";
import meal2 from "@/assets/images/sp-meal2.png";
import meal3 from "@/assets/images/sp-meal3.png";
import graph from "@/assets/images/graph.png";
import ai from "@/assets/images/ai.svg";
import { useState } from "react";
import Modal from "../componetns/popup/Modal";
import LayerPopup from "../componetns/popup/LayerPopup";
import Toast from "../componetns/popup/Toast";
import LineChart from "../componetns/Chart/Linechart";
import AreaChart from "../componetns/Chart/AreaChart";
import AiBanner from "../componetns/AiBanner";

const Home = () => {
  //모달
  const [isOpen, setIsOpen] = useState(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const handleToastClick = (msg) => {
    setToastMessage(msg); // 토스트 메시지 변경
    setToastOpen(true); // 토스트 열기
  };

  const [layerPopupOpen, setLayerPopupOpen] = useState(false);
  const [layerPopupOpen2, setLayerPopupOpen2] = useState(false);

  const [confirmMessage, setConfirmtMessage] = useState("");
  const [confirmDesc, setConfirmtDesc] = useState("");

  const handleModalClick = (msg, desc = "") => {
    setConfirmtMessage(msg); // 모달 메시지 변경
    setConfirmtDesc(desc); // 모달 메시지 변경
    setIsOpen(true); // 모달 열기
  };

  const handleClick = (index) => {
    setActiveIndex(index); // 클릭한 항목 index 저장
  };
  const [activeTab, setActiveTab] = useState("Month"); // 초기 선택은 Month

  const tabs = ["Day", "Week", "Month"];

  //health data
  const healthData = [
    {
      tit: "혈압",
      val: "130/85 mmHg",
      status: "orange",
      label: "주의",
      chartType: "line",
      yTitle: "혈압(mmHg)",
      curve: "straight",
      series: [
        {
          name: "혈압",
          data: [50, 41, 55, 51, 49, 62, 69, 61, 48, 61, 48, 53],
        },
      ],
    },
    {
      tit: "심박수",
      val: "78 bpm",
      status: "red",
      label: "위험",
      chartType: "line",
      yTitle: "심박수(bpm)",
      curve: "straight",
      series: [
        {
          name: "심박수",
          data: [78, 80, 82, 85, 88, 90, 92, 94, 92, 90, 88, 85],
        },
      ],
    },
    {
      tit: "체중",
      val: "68kg",
      status: "red",
      label: "위험",
      chartType: "area",
      yTitle: "체중(kg)",
      curve: "smooth",
      series: [
        {
          name: "체중",
          data: [
            65.0, 65.5, 66.0, 66.5, 67.0, 67.5, 68.0, 68.3, 68.5, 68.7, 68.9,
            70.0,
          ],
        },
      ],
    },
    {
      tit: "근육량",
      val: "24kg",
      status: "green",
      label: "정상",
      chartType: "area",
      yTitle: "근육량(kg)",
      curve: "smooth",
      series: [
        {
          name: "근육량",
          data: [
            23.5, 23.6, 23.7, 23.8, 23.9, 24.0, 24.0, 24.0, 24.0, 24.0, 24.0,
            24.0,
          ],
        },
      ],
    },
    {
      tit: "혈당",
      val: "100 mg/dL",
      status: "orange",
      label: "주의",
      chartType: "line",
      yTitle: "혈당(mg/dL)",
      curve: "straight",
      series: [
        {
          name: "혈당",
          data: [97, 97, 97.2, 97.5, 97.8, 98, 97.8, 97, 96, 97, 99, 110],
        },
      ],
    },
    {
      tit: "체지방",
      val: "29%",
      status: "green",
      label: "정상",
      chartType: "area",
      yTitle: "체지방(%)",
      curve: "smooth",
      series: [
        {
          name: "체지방",
          data: [
            28.0, 28.1, 28.2, 28.3, 28.4, 28.3, 28.1, 28.3, 28.2, 28.0, 28.0,
            28.3,
          ],
        },
      ],
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  //render chart
  const renderChart = () => {
    if (activeIndex === null) return null; // 아무것도 선택되지 않았으면 차트 렌더링 안함

    const activeItem = healthData[activeIndex];

    if (activeItem.chartType === "line") {
      return (
        <div className="chart-box">
          <LineChart
            yTitle={activeItem.yTitle}
            curve={activeItem.curve}
            series={activeItem.series}
          />
        </div>
      );
    }

    if (activeItem.chartType === "area") {
      return (
        <div className="chart-box">
          <AreaChart
            yTitle={activeItem.yTitle}
            curve={activeItem.curve}
            series={activeItem.series}
          ></AreaChart>
        </div>
      );
    }

    return null;
  };

  const [activeMealIndex, setActiveMealIndex] = useState(0);
  const meals = [
    {
      img: meal,
      title: "한방 삼계탕",
      desc: "단백질,탄수화물,지방",
      kcal: 865,
    },
    {
      img: meal2,
      title: "버섯 전복탕",
      desc: "단백질,탄수화물,지방",
      kcal: 296,
    },
    {
      img: meal3,
      title: "빠네 파스타",
      desc: "단백질,탄수화물,지방",
      kcal: 960,
    },
  ];

  return (
    <div>
      <Header></Header>
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)}>
        <span className="chk-ico">
          <i className="ri-check-line"></i>
        </span>
        <p className="b-tit bold mb-10">{confirmMessage}</p>
        <div className="desc">{confirmDesc}</div>
      </Modal>
      <LayerPopup
        layerPopupOpen={layerPopupOpen}
        onClose={() => setLayerPopupOpen(false)}
      >
        <p className="title bold mb-30 ">내일의 식단</p>
        <ul className="card-box flex-space mb-40">
          <li className="box-inner">
            <p className="b-tit col bold">아침</p>
            <div className="img-box mt-10">
              <img src={breakfast2} alt="" />
            </div>
            <p className="b-tit menu mt-20">
              잡곡밥, 계란말이,두부 미역국, 김치 조금,과일
            </p>
            <p className="desc mb-20">단백질,탄수화물,지방,나트륨</p>
            <div className="ta-right value">
              350 <span className="unit">kcal</span>
            </div>
          </li>
          <li className="box-inner">
            <p className="b-tit col bold">점심</p>
            <div className="img-box mt-10">
              <img src={lunch2} alt="" />
            </div>
            <p className="b-tit menu mt-20">
              현미밥, 연어구이, 시금치나물,두부조림, 배추된장국
            </p>
            <p className="desc mb-20">단백질,탄수화물,지방,나트륨</p>
            <div className="ta-right value">
              550 <span className="unit">kcal</span>
            </div>
          </li>
          <li className="box-inner">
            <p className="b-tit col bold">저녁</p>
            <div className="img-box mt-10">
              <img src={dinner2} alt="" />
            </div>
            <p className="b-tit menu mt-20">
              현미밥, 닭가슴살 구이, 오이무침, 두부 된장국,바나나
            </p>
            <p className="desc mb-20">단백질,탄수화물,지방,염분</p>
            <div className="ta-right value">
              250 <span className="unit">kcal</span>
            </div>
          </li>
        </ul>
      </LayerPopup>
      <LayerPopup
        layerPopupOpen={layerPopupOpen2}
        onClose={() => setLayerPopupOpen2(false)}
        buttonTxt="신청하기"
      >
        <p className="title bold mb-30 ">특식을 선택해주세요.</p>
        <ul className="card-box meal flex-space mb-40">
          {meals.map((m, index) => (
            <li
              key={index}
              className={`box-inner ${
                activeMealIndex === index ? "active" : ""
              }`}
              onClick={() => setActiveMealIndex(index)}
            >
              <div className="img-box mt-10">
                <img src={m.img} alt={m.title} />
              </div>
              <p className="b-tit menu mt-20">{m.title}</p>
              <p className="desc mb-20">{m.desc}</p>
              <div className="ta-right value">
                {m.kcal} <span className="unit">kcal</span>
              </div>
            </li>
          ))}
        </ul>
      </LayerPopup>
      <Toast
        toastOpen={toastOpen}
        message={toastMessage}
        onClose={() => setToastOpen(false)}
      ></Toast>

      <section className="section">
        <div className="container">
          <div className="card-container">
            <Card flex={2} title="오늘의 건강상태 요약">
              <div className="flex-space">
                <ul className="health-box mt-20 flex-box">
                  {healthData.map((item, index) => (
                    <li
                      key={index}
                      className={activeIndex === index ? "active" : ""}
                      onClick={() => handleClick(index)}
                    >
                      <p className="tit">{item.tit}</p>
                      <span className={`badge ${item.status}`}>
                        {item.label}
                      </span>
                      <p className="val">{item.val}</p>
                    </li>
                  ))}
                </ul>
                <div className="graph-box">
                  <div className="flex-space">
                    <p className="b-tit">
                      [
                      {activeIndex !== null
                        ? healthData[activeIndex].tit
                        : "체지방"}{" "}
                      변화]
                    </p>
                    <p className="s-tit">인바디 연동 데이터</p>
                  </div>
                  <div className="tab-box-btn mt-20">
                    {tabs.map((tab) => (
                      <button
                        key={tab}
                        className={`tab ${activeTab === tab ? "on" : ""}`}
                        onClick={() => setActiveTab(tab)}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                  {renderChart()}
                </div>
              </div>
            </Card>

            <Card flex={1} title="복약 알림">
              <div className="box-inner mt-20">
                <dl>
                  <dd className="tit">
                    <i className="ri-time-fill col"></i>오전 9시
                  </dd>
                  <dd className="tit">
                    <i className="ri-capsule-fill col"></i>고혈압약 (Amlodipine)
                  </dd>
                  <dd className="tit">
                    <i className="ri-calendar-event-fill col"></i>매일 1회
                  </dd>
                </dl>
              </div>
              <div className="alert-bn mt-20">
                <i className="ri-alert-fill danger"></i>식후 30분 후 복용하시고
                물과 함께 삼키세요.
              </div>

              <div className="btn-box mt-20">
                <Button
                  type={"primary"}
                  onClick={() => handleToastClick("복약 완료 되었습니다.")}
                >
                  복용완료
                </Button>
                <Button
                  type={"secondary"}
                  onClick={() => {
                    handleModalClick(
                      "30분 후 재알림이 발송됩니다",
                      "계속 진행 하시겠습니까?"
                    );
                  }}
                >
                  나중에 알림
                </Button>
              </div>
            </Card>
          </div>
          <div className="card-container ">
            <Card flex={1} title="최근 진료 및 처방 내역">
              <div className="box-inner mt-20 mb-10">
                <div className="flex-space">
                  <span className="col bold b-tit">담당의사 : 김호진 원장</span>
                  <span className=" s-tit">최근 검사 날짜 : 2024-04-19</span>
                </div>
                <ul className="box-inner-lists ">
                  <li>
                    <span className="s-tit">혈액</span>
                    <p className="val">
                      콜레스테롤 220mg/dL{" "}
                      <span className="badge red ml-10">위험</span>
                    </p>
                  </li>
                  <li>
                    <span className="s-tit">소변</span>
                    <p className="val">
                      100 mg/dLIoMT{" "}
                      <span className="badge orange ml-10">주의</span>
                    </p>
                  </li>
                  <li>
                    <span className="s-tit">심전도</span>
                    <p className="val">
                      60~100 bpm <span className="badge green ml-10">정상</span>
                    </p>
                  </li>
                  <li>
                    <span className="s-tit">다음 검진일</span>
                    <p className="val">2024-09-01 </p>
                  </li>
                </ul>
              </div>

              <AiBanner
                desc="다음 검진 시 콜레스테롤 수치가 10%
                상승할 가능성이 있습니다. 식단 조절을 권장합니다."
              ></AiBanner>

              <p className="b-tit mt-30">처방 약 목록</p>
              <ul className="box-inner-lists">
                <li>
                  <span className="desc">아모디핀정 5mg – 1일 1회 아침</span>
                </li>
                <li>
                  <span className="desc">아모디핀정 5mg – 1일 1회 아침</span>
                </li>
              </ul>
            </Card>
            <Card flex={2} title="오늘의 건강 식단">
              <div className="ta-right btn-box-right  mb-20">
                <Button
                  type={""}
                  onClick={() => {
                    setLayerPopupOpen(true);
                  }}
                >
                  내일의 식단 미리보기
                </Button>
                <Button
                  type={"primary"}
                  onClick={() => setLayerPopupOpen2(true)}
                >
                  특식신청
                </Button>
              </div>
              <ul className="card-box flex-space mb-20">
                <li className="box-inner">
                  <p className="b-tit col bold">아침</p>
                  <div className="img-box mt-10">
                    <img src={breakfast} alt="" />
                  </div>
                  <p className="b-tit menu mt-20">
                    미음, 달걀찜, 사과조각, 두유
                  </p>
                  <p className="desc mb-20">단백질,섬유소,나트륨</p>
                  <div className="ta-right value">
                    350 <span className="unit">kcal</span>
                  </div>
                </li>
                <li className="box-inner">
                  <p className="b-tit col bold">점심</p>
                  <div className="img-box mt-10">
                    <img src={lunch} alt="" />
                  </div>
                  <p className="b-tit menu mt-20">
                    잡곡밥, 닭가슴살 구이, 나물무침, 배추된장국
                  </p>
                  <p className="desc mb-20">단백질,탄수화물,나트륨</p>
                  <div className="ta-right value">
                    550 <span className="unit">kcal</span>
                  </div>
                </li>
                <li className="box-inner">
                  <p className="b-tit col bold">저녁</p>
                  <div className="img-box mt-10">
                    <img src={dinner} alt="" />
                  </div>
                  <p className="b-tit menu mt-20">
                    죽, 연어구이, 오이무침, 감자조림
                  </p>
                  <p className="desc mb-20">단백질,오메가 3,염분</p>
                  <div className="ta-right value">
                    250 <span className="unit">kcal</span>
                  </div>
                </li>
              </ul>
              <AiBanner desc="   물은 하루 6~8잔 이상!"></AiBanner>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Home;
