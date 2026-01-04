import React, { useState } from "react";

import CartSummary from "./components/CartManagement/CartSummary";
import CartControls from "./components/CartManagement/CartControls";
import CartStatistics from "./components/CartManagement/CartStatistics";

export default function App() {
  const [itemsCount, setItemsCount] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const [actionsCount, setActionsCount] = useState(0);

  const incrementItemsCount = () => {
    setTotalPrice(totalPrice + 100);
    setItemsCount(itemsCount + 1);
  };

  const decrementItemsCount = () => {
    setTotalPrice(totalPrice - 100);
    setItemsCount(itemsCount - 1);
  };

  const clearItemsCount = () => {
    setTotalPrice(0);
    setItemsCount(0);
  };

  // const inputCounter = (value) => {
  //   setItemsCount(itemsCount + 1);
  //   setTotalPrice(totalPrice + value);
  // };

  const liftingActionsCount = (value) => {
    setActionsCount(value);
  };

  return (
    <>
      <CartSummary itemsCount={itemsCount} totalPrice={totalPrice} />

      <CartControls
        incrementItemCount={incrementItemsCount}
        decrementItemCount={decrementItemsCount}
        clearItemsCount={clearItemsCount}
        // inputCounter={inputCounter}
        liftingActionsCount={liftingActionsCount}
      />

      <CartStatistics
        actionsCount={actionsCount}
        itemsCount={itemsCount}
        totalPrice={totalPrice}
      />
    </>
  );
}
