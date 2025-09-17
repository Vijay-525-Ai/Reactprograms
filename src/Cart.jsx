import React, { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  clearCart,
  addOrder,
} from "./Storte";
import QRCode from "react-qr-code";
import "./Cart.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import emailjs from "@emailjs/browser";
import { useNavigate } from "react-router-dom";

function Cart() {
  const cartitems = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [message, setMessage] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [upiId, setUpiId] = useState("mystore@upi");

  // ✅ Clear stale pending order on load if already logged in
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user && localStorage.getItem("pendingOrder")) {
      localStorage.removeItem("pendingOrder");
    }
  }, []);

  const total = cartitems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const finalprice = total - discount;

  const applyCoupon = () => {
    let discountValue = 0;
    if (coupon === "SAVE10") discountValue = total * 0.1;
    else if (coupon === "SAVE20" || coupon === "KAPPA20")
      discountValue = total * 0.2;
    else {
      setMessage("❌ Invalid Coupon Code");
      toast.error("Invalid coupon code ❌");
      return;
    }
    setDiscount(discountValue);
    setMessage(
      `✅ Coupon ${coupon} applied (${(discountValue / total) * 100}% OFF)`
    );
    toast.success(`Coupon ${coupon} applied! 🎉`);
  };

  const handleCheckout = () => {
    if (!customerEmail) {
      toast.error("⚠️ Please enter your email before checkout.");
      return;
    }
    if (!paymentMethod) {
      toast.error("⚠️ Please select a payment method.");
      return;
    }

    const user = localStorage.getItem("user");
    if (!user) {
      const pendingOrder = {
        id: Date.now(),
        email: customerEmail,
        items: cartitems,
        total: finalprice.toFixed(2),
        discount: discount.toFixed(2),
        paymentMethod,
        upiId,
        date: new Date().toLocaleString(),
      };
      localStorage.setItem("pendingOrder", JSON.stringify(pendingOrder));
      toast.info("🔑 Please sign up or log in before checkout.");
      navigate("/signup");
      return;
    }

    const orderData = {
      id: Date.now(),
      email: customerEmail,
      items: cartitems,
      total: finalprice.toFixed(2),
      discount: discount.toFixed(2),
      paymentMethod,
      upiId,
      date: new Date().toLocaleString(),
    };

    dispatch(addOrder(orderData));
    dispatch(clearCart());

    const templateParams = {
      email: customerEmail,
      order_id: orderData.id,
      orders: cartitems
        .map(
          (item) =>
            `${item.name} x ${item.quantity} = $${(
              item.price * item.quantity
            ).toFixed(2)}`
        )
        .join("\n"),
      total: finalprice.toFixed(2),
      discount: discount.toFixed(2),
      paymentMethod,
      upiId: paymentMethod === "upi" ? upiId : "QR Code",
      date: orderData.date,
    };

    emailjs
      .send("service_7wxpizo", "template_9t522yz", templateParams, "saORt6c8xf7qh5d1D")
      .then(
        () => toast.success("✅ Order placed & email sent!"),
        (error) => {
          console.error(error);
          toast.error("❌ Order placed but failed to send email.");
        }
      );
  };

  return (
    <div className="cart-page">
      <div className="cart-container">
        {/* === LEFT SIDE: CART ITEMS === */}
        <div className="cart-items-wrapper">
          <h1 className="cart-title">🛒 Your Cart</h1>
          {cartitems.length === 0 ? (
            <p className="cart-empty">No items in the cart</p>
          ) : (
            <ul className="cart-list">
              {cartitems.map((item) => (
                <li key={item.id} className="cart-item">
                  <img src={item.image} alt={item.name} className="cart-item-img" />
                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>
                      ${item.price} × {item.quantity}
                    </p>
                  </div>
                  <div className="cart-buttons">
                    <button onClick={() => dispatch(increaseQuantity({ id: item.id }))}>
                      +
                    </button>
                    <button onClick={() => dispatch(decreaseQuantity({ id: item.id }))}>
                      -
                    </button>
                    <button onClick={() => dispatch(removeFromCart({ id: item.id }))}>
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* === RIGHT SIDE: SUMMARY, COUPON, PAYMENT === */}
        <div className="cart-summary">
          <div className="coupon-section">
            <input
              type="text"
              placeholder="Enter coupon"
              value={coupon}
              onChange={(e) => setCoupon(e.target.value)}
            />
            <button onClick={applyCoupon}>Apply</button>
            {message && <p className="coupon-message">{message}</p>}
          </div>

          <div className="email-section">
            <label>Email:</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={customerEmail}
              onChange={(e) => setCustomerEmail(e.target.value)}
            />
          </div>

          <div className="totals">
            <p>Total: ${total.toFixed(2)}</p>
            <p>Discount: -${discount.toFixed(2)}</p>
            <h2>Final Amount: ${finalprice.toFixed(2)}</h2>
          </div>

          <div className="payment-section">
            <h3>Select Payment Method:</h3>
            <div className="payment-options">
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="qr"
                  onChange={() => setPaymentMethod("qr")}
                />
                QR Code
              </label>
              <label>
                <input
                  type="radio"
                  name="payment"
                  value="upi"
                  onChange={() => setPaymentMethod("upi")}
                />
                UPI
              </label>
            </div>

            {paymentMethod === "qr" && (
              <div className="qr-section">
                <p>Scan QR to pay ₹{finalprice.toFixed(2)}</p>
                <QRCode
                  value={`upi://pay?pa=${upiId}&pn=MyStore&am=${finalprice.toFixed(
                    2
                  )}&cu=INR`}
                />
                <p>UPI ID: {upiId}</p>
              </div>
            )}

            {paymentMethod === "upi" && (
              <div className="upi-section">
                <input
                  type="text"
                  placeholder="Enter your UPI ID"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                />
                {upiId && (
                  <div className="qr-section">
                    <p>Scan QR to pay ₹{finalprice.toFixed(2)}</p>
                    <QRCode
                      value={`upi://pay?pa=${upiId}&pn=MyStore&am=${finalprice.toFixed(
                        2
                      )}&cu=INR`}
                    />
                  </div>
                )}
              </div>
            )}
          </div>

          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
}

export default Cart;
