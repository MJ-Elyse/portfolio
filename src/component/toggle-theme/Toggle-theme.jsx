import React, { useState, useEffect } from "react";
import { Sun, Moon } from "lucide-react";

import "./Toggle-theme.scss";

const Toggle = ({ handleChange, isChecked }) => {
  const [isDark, setDark] = useState(isChecked);

  const handleChangeAll = () => {
    setDark(!isDark);
    handleChange();
  };

  useEffect(() => {
    const systemPreference = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if(systemPreference) {
      handleChangeAll();
    }
  }, []);


  return (
    <div className="toggle-container">
      <div className="toggle-content">
        <div className="toggle" onClick={handleChangeAll}>
          <div className={`icon-wrapper ${isDark ? 'moon' : 'sun'}`}>
            {!isDark ? <Sun className="icon" size={22} /> : <Moon className="icon moon-icon" size={22} />}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Toggle;
