import styles from "./Item.module.css";

const Item = ({ fooditem, bought, handledBuyBtnClick }) => {
  return (
    <li classNameNameName={`list-group-item ${bought && "active"}`}>
      <span classNameNameName={styles.kgspan}>{fooditem}</span>
      <button
        classNameNameName={`${styles.button} btn btn-success`}
        onClick={handledBuyBtnClick}
      >
        Buy
      </button>
    </li>
  );
};

export default Item;
