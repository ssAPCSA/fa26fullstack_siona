import React from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  return (
    <div>
      <nav className="navbar navbar-dark bg-dark mb-4">
        <div className="container">
          <span className="navbar-brand">Shopping Cart</span>
        </div>
      </nav>

      <div className="container">
        <div className="row">
          <div className="col-lg-8">
            <h2 className="mb-4">Products</h2>
            <ProductList />
          </div>

          <div className="col-lg-4">
            <Cart />
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;