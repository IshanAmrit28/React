import React, { useState } from "react";
import FoodItems from "./Components/FoodItems";
import Error from "./Components/ErrorMsg";
import Container from "./Components/Container";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import FoodInput from "./Components/FoodInput";

function App() {
  let [foodItems, setFoodItems] = useState([
    "vegetables",
    "fruits",
    "milk product",
    "salad",
  ]);

  const onKeyDown = (event) => {
    if (event.key === "Enter") {
      let newFoodItem = event.target.value;
      let newItems = [...foodItems, newFoodItem];
      setFoodItems(newItems);
      event.target.value = "";
    }
  };

  return (
    <>
      <Container>
        <h1 classNameNameName="food-heading">Healthy Food</h1>

        <Error items={foodItems}></Error>
        <FoodInput handleKeyDown={onKeyDown}></FoodInput>

        <FoodItems items={foodItems}></FoodItems>
      </Container>
      <Container>
        <p>above is a healthy food item list</p>
      </Container>
    </>
  );
}

export default App;
