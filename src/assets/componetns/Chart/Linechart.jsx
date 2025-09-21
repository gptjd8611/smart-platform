import React, { useState, useEffect } from "react";
import Chart from "react-apexcharts";

const LineChart = ({ series, yTitle, curve = "smooth" }) => {
  const [chartData, setChartData] = useState({ series: [], options: {} });
  useEffect(() => {
    setChartData({
      series: series || [
        {
          name: "체중",
          data: [50, 41, 55, 51, 49, 62, 69, 61, 48, 61, 48, 53],
        },
      ],
      options: {
        chart: {
          width: "100%",
          height: 300,
          type: "line",
          zoom: { enabled: false },
          toolbar: {
            show: false, // ✅ 툴바 안 보이게
          },
        },
        dataLabels: { enabled: false },
        stroke: {
          curve: curve,
          width: 2,
          colors: ["#3775d2"],
        },
        xaxis: {
          categories: [
            "1월",
            "2월",
            "3월",
            "4월",
            "5월",
            "6월",
            "7월",
            "8월",
            "9월",
            "10월",
            "11월",
            "12월",
          ],
        },
        yaxis: {
          title: { text: yTitle },
        },
      },
    });
  }, [series, yTitle, curve]);

  return (
    <div className="chart-box">
      <Chart
        options={chartData.options}
        series={chartData.series}
        type="line"
        height={300}
      />
    </div>
  );
};

export default LineChart;
