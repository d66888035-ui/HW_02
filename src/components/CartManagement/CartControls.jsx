import React, { useState, useEffect } from "react";
import "./styles.sass"

export default function CartControls({
  incrementItemCount,
  decrementItemCount,
  clearItemsCount,
  // inputCounter,
  liftingActionsCount,
}) {
  const [actionsCount, setActionsCount] = useState(0);

  const handleIncrementItemsCount = () => {
    incrementItemCount();
    setActionsCount((prevState) => prevState + 1);
  };

  const handleDecrementItemsCount = () => {
    decrementItemCount();
    setActionsCount((prevState) => prevState + 1);
  };

  const handleClearItemsCount = () => {
    clearItemsCount();
    setActionsCount((prevState) => prevState + 1);
  };

  // const handleInputCounter = (e) => {
  //   const value = e.target.value;
  //   value && inputCounter(+value);
  // };

  useEffect(() => {
    liftingActionsCount(actionsCount);
  }, [actionsCount]);


  return (
    <div className="itemsCounter">
      <button onClick={handleIncrementItemsCount}>Add item</button>
      <button onClick={handleDecrementItemsCount}>Remove item</button>
      <button onClick={handleClearItemsCount}>Clear cart</button>

      {/* <input type="number" onBlur={handleInputCounter} /> */}
    </div>
  );
}
