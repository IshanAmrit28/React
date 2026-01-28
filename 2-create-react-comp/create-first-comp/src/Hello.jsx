function Hello() {
  let myName = "ISHAN";
  let fullName = () => {
    return "Ishan Amrit Srivastava";
  };
  return (
    <h3>
      this is {myName} belloo. My full name is {fullName()}
    </h3>
  );
}
export default Hello;
