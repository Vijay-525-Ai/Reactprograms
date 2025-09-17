import React from "react";
import { useSelector } from "react-redux";
import "./Order.css";

function Order() {
  const orders = useSelector((state) => state.orders);

  return (
    <div className="order-page">
      <h1>📦 Your Orders</h1>

      {orders.length === 0 ? (
        <p>No orders placed yet.</p>
      ) : (
        <div className="orders-wrapper">
          {orders.map((order) => (
            <div key={order.id} className="order-card">
              <h3>Order ID: {order.id}</h3>
              <p>Date: {order.date}</p>
              <p>Email: {order.email}</p>
              <p>Total Paid: ${order.total} (Discount: ${order.discount})</p>

              <ul>
                {order.items.map((item) => (
                  <li key={item.id}>
                    <img
                      src={item.image || "https://via.placeholder.com/50"}
                      alt={item.name}
                    />
                    <span>{item.name} - ${item.price} × {item.quantity}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Order;
