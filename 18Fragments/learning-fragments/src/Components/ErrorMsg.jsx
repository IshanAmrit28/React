function Error(fooditem) {
  // let fooditem = [];
  return <>{fooditem.length === 0 && <h3>I am still hunugry</h3>}</>;
}
export default Error;
