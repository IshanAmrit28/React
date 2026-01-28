import styles from "./App.module.css";
import Display from "./Components/Display";
import ButtonsContainer from "./Components/ButtonsContainer";
import { useState } from "react";
import ContactDesigner from "./Components/ContactDesigner";

function App() {
  let [calval, setCalval] = useState("");
  const onButtonClick = (buttonText) => {
    console.log(buttonText);

    if (buttonText === "C") {
      setCalval("");
    } else if (buttonText === "=") {
      const result = eval(calval);
      setCalval(result);
    } else {
      const newDisplayVlue = calval + buttonText;
      setCalval(newDisplayVlue);
    }
  };
  return (
    // <div classNameNameName={styles.calculator}>
    //   <Display displayValue={calval}></Display>
    //   <ButtonsContainer onButtonClick={onButtonClick}></ButtonsContainer>
    // </div>
    <>
      <ContactDesigner />
    </>
  );
}

export default App;
