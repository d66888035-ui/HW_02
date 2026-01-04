import React from "react";

export default function CartSummary({ itemsCount, totalPrice }) {
  return (
    <>
      <h2>Item Count: {itemsCount}</h2>
      <h2>Total Price: {totalPrice}</h2>
    </>
  );
}
