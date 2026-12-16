import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearCart } from "../store/cartSlice";
import CartItem from "./CartItem";

function Cart() {
  const items = useSelector((state) => state.cart.items);
  const totalQuantity = useSelector((state) => state.cart.totalQuantity);
  const dispatch = useDispatch();

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleClearCart = () => {
    dispatch(clearCart());
  };

  return (
    <div className="card">
      <div className="card-header">
        <h4 className="mb-0">Shopping Cart ({totalQuantity})</h4>
      </div>

      <div className="card-body">
        {items.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}

            <div className="mt-3">
              <h5>Total: ${totalPrice.toFixed(2)}</h5>
              <button
                className="btn btn-danger"
                onClick={handleClearCart}
              >
                Clear Cart
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;