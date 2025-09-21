import { useState } from "react";


const Toggle = ({
                    labels = false,       // false면 글씨 없음, ["Light", "Dark"] 배열이면 글씨 표시
                    defaultOn = false,
                    onChange,
                    onIcon,
                    offIcon,
                     big=false,
                }) => {
    const [isOn, setIsOn] = useState(defaultOn);

    const handleToggle = () => {
        const newValue = !isOn;
        setIsOn(newValue);
        if (onChange) onChange(newValue);
    };

    return (
        <div className={`toggle ${labels ? "with-labels" : "no-labels"}`}>
            <div className={`slider ${big ? "big" : ""}`} onClick={handleToggle}>
                <div className={`knob ${isOn ? "on" : "off"}`}>
                    {isOn ? onIcon: offIcon }
                    {labels && <span className={`label ${isOn ? "active" : ""}`}>

                          {isOn ? labels[0] : labels[1] }
                        </span>}
                </div>

            </div>


        </div>
    );
};

export default Toggle;
