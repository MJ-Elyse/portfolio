import React, { useState, useEffect } from 'react';
import './App.scss';
import Mobile from './modules/mobile/Mobile';

const App = () => {
  const [isDark, setDark] = useState(false);  

  const handleChange = () => {
    setDark(!isDark);
  }
  
  return (
    <div className="app-container" data-theme={isDark ? "dark" : "light"}>
      <Mobile handleChange = {handleChange} isChecked = {isDark} />    
    </div>
  );
}

export default App;
