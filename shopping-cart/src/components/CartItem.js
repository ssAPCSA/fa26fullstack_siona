import React from "react";
import { useDispatch } from "react-redux";
import { removeItem, updateQuantity } from "../store/cartSlice";

function CartItem({ item }) {
  const dispatch = useDispatch();

  const handleQuantityChange = (newQuantity) => {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: newQuantity,
      })
    );
  };

  const handleRemove = () => {
    dispatch(removeItem(item.id));
  };

  return (
    <div className="d-flex justify-content-between align-items-center border-bottom py-3">
      <div>
        <h6>{item.name}</h6>
        <p className="mb-0">${item.price.toFixed(2)} each</p>
      </div>

      <div className="d-flex align-items-center gap-2">
        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => handleQuantityChange(item.quantity - 1)}
        >
          -
        </button>

        <span>{item.quantity}</span>

        <button
          className="btn btn-outline-secondary btn-sm"
          onClick={() => handleQuantityChange(item.quantity + 1)}
        >
          +
        </button>

        <button
          className="btn btn-danger btn-sm"
          onClick={handleRemove}
        >
          Remove
        </button>
      </div>
    </div>
  );
}

export default CartItem;