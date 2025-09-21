import { useState, useEffect, useRef } from "react";

const Range = () => {
  const [val, setVal] = useState(50);
  const rangeRef = useRef(null);

  // 값이 바뀔 때마다 배경 업데이트
  useEffect(() => {
    if (rangeRef.current) {
      const min = rangeRef.current.min || 0;
      const max = rangeRef.current.max || 100;
      const percentage = ((val - min) / (max - min)) * 100;

      rangeRef.current.style.background = `linear-gradient(to right, #2c6ed5 ${percentage}%, #eee ${percentage}%)`;
    }
  }, [val]);

  return (
    <input
      ref={rangeRef}
      type="range"
      min="0"
      max="100"
      value={val}
      className="range"
      onChange={(e) => setVal(e.target.value)}
    />
  );
};

export default Range;
