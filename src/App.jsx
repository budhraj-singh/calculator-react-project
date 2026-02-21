import Display from  "./components/Display"
import ButtonCon from "./components/ButtonCon"
import style from"./App.module.css"
import { useState } from "react"

function App() {
  const [calVal, setCalVal] = useState();
  const onButtonClick = (buttonText) => {
    if (buttonText === "c") {
      setCalVal("");
    } else if (buttonText === "="){
      const result = eval(calVal);
      setCalVal(result);
} else {
  const newDisplayValue = calVal + buttonText;
  setCalVal(newDisplayValue);
}

  }

  return <div className={style.calculator}>
    <Display displayValue={calVal} />
    <ButtonCon onButtonClick={onButtonClick} />
  </div> 
}

export default App
