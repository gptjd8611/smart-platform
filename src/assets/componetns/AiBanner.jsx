import React, { ReactNode } from "react";

const AiBanner = ({ desc }) => {
  return (
    <div className="ai-banner">
      <div className="ai">
        <svg viewBox="0 0 400 400" width="60" height="60">
          {/* 배경 */}
          <rect width="100%" height="100%" fill="transparent" />

          {/* AI 텍스트 */}
          <text
            x="50%"
            y="50%"
            textAnchor="middle"
            dy=".35em"
            fontSize="15rem"
            fontFamily="monospace"
            fill="none"
            stroke="#00f7ff"
            strokeWidth="3"
          >
            AI
          </text>

          {/* 움직이는 원형 웨이브 */}
          <circle
            cx="200"
            cy="200"
            r="150"
            stroke="url(#grad)"
            strokeWidth="8"
            fill="none"
            strokeDasharray="20 10"
            strokeDashoffset="0"
          >
            <animate
              attributeName="stroke-dashoffset"
              from="0"
              to="200"
              dur="5s"
              repeatCount="indefinite"
            />
          </circle>

          {/* 그라데이션 정의 */}
          <defs>
            <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#00f7ff" />
              <stop offset="100%" stopColor="#ff00ff" />
            </linearGradient>
          </defs>
        </svg>
      </div>
      {desc}
    </div>
  );
};
export default AiBanner;
