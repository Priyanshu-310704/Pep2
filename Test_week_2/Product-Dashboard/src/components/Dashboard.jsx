import React, { useState } from "react";
import "../App.css";

const products = [
  { id: 1, name: "Mobile", price: 15000 },
  { id: 2, name: "Fridge", price: 10000 },
  { id: 3, name: "AC", price: 30000 }
];

const Dashboard = () => {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const toggleCart = (product) => {
    if (cart.includes(product.id)) {
      setCart(cart.filter((id) => id !== product.id));
      setTotal(total - product.price);
    } else {
      setCart([...cart, product.id]);
      setTotal(total + product.price);
    }
  };

  return (
    <div className="container">
      <h2>Product List</h2>

      <table>
        <thead>
          <tr>
            <th>Product Name</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {products.map((product) => {
            const isInCart = cart.includes(product.id);

            return (
              <tr key={product.id}>
                <td>{product.name}</td>
                <td>{product.price}</td>
                <td>
                  <button
                    className={isInCart ? "remove" : "add"}
                    onClick={() => toggleCart(product)}
                  >
                    {isInCart ? "Remove from Cart" : "Add to Cart"}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      <div className="total">
        <strong>Total Price: {total}</strong>
      </div>
    </div>
  );
};

export default Dashboard;
