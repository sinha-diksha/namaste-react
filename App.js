{
  /* <div id="parent">
  <div id="child">
    <h1></h1>
  </div>
</div>; */
}

const parent = React.createElement("div", { id: "parent" }, [
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "I am heading"),
    React.createElement("h2", {}, "I am heading"),
  ]),
  React.createElement("div", { id: "child" }, [
    React.createElement("h1", {}, "I am heading"),
    React.createElement("h2", {}, "I am heading"),
  ]),
]);
// const heading = React.createElement(
//   "h1",
//   { id: "heading", xyz: "abc" },
//   "Hello from React",
// );
// console.log(typeof heading, heading);
const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(parent);
