import React from "react";

export default function CartStatistics({
  itemsCount,
  totalPrice,
  actionsCount,
}) {
  return (
    <>
      <div>Item count statistics: {itemsCount}</div>
      <div>Price statistics: {totalPrice}</div>
      <div>Action statistics: {actionsCount}</div>
    </>
  );
}
