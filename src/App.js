import { React, ReactDOM } from "react";

const Pizza = (props) => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, props.title),
    React.createElement("p", {}, props.description),
    React.createElement("ul", {}, [
      React.createElement("li", {}, "Albero"),
      React.createElement("li", {}, "Burrata"),
      React.createElement("li", {}, "Veggie"),
      React.createElement("li", {}, "Thin Crust"),
    ]),
    React.createElement(
      "ul",
      {},
      props.toppings.map((topping) => React.createElement("li", {}, topping)),
    ),
  ]);
};

const App = () => {
  return React.createElement("div", {}, [
    React.createElement("h1", {}, "Hello, Everyone! Padre desu"),
    React.createElement(Pizza, {
      title: "Delicious Pizza",
      description: "A tasty pizza for everyone!",
      toppings: ["Mozzarella", "Pepperoni", "Mushrooms", "Bell Peppers"],
    }),
  ]);
};

const container = document.getElementById("root");
const root = ReactDOM.createRoot(container);
root.render(React.createElement(App));
