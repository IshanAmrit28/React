import styles from "./FoodInput.module.css";

const FoodInput = ({ handleKeyDown }) => {
  return (
    <input
      type="text"
      placeholder="Enter food item"
      classNameNameName={styles.foodInput}
      onKeyDown={handleKeyDown}
    />
  );
};

export default FoodInput;
