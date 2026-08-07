import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "./Storte";
import "./Milk.css";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useState } from "react";

function Milk() {
  const dispatch = useDispatch();
  const MilkItems = useSelector((state) => state.products.Milk);

  // ✅ Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const totalPages = Math.ceil(MilkItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentItems = MilkItems.slice(startIndex, startIndex + itemsPerPage);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
    toast.success(`${item.name} added to cart 🛒`, {
      position: "top-center",
      autoClose: 2000,
    });
  };

  return (
    <div className="milk-container">
      <h1 className="milk-title">🥛 Milk Products</h1>

      {/* ✅ Grid of cards */}
      <div className="milk-grid">
        {currentItems.map((item) => (
          <div key={item.id} className="milk-card">
            <img src={item.image} alt={item.name} className="milk-image" />
            <h3>{item.name}</h3>
            <p>${item.price}</p>
            <button onClick={() => handleAddToCart(item)}>ADD TO CART</button>
          </div>
        ))}
      </div>

      {/* ✅ Pagination */}
      <div className="pagination">
        <button
          onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
          disabled={currentPage === 1}
        >
          ◀ Prev
        </button>

        {Array.from({ length: totalPages }, (_, i) => (
          <button
            key={i + 1}
            onClick={() => setCurrentPage(i + 1)}
            className={currentPage === i + 1 ? "active" : ""}
          >
            {i + 1}
          </button>
        ))}

        <button
          onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
          disabled={currentPage === totalPages}
        >
          Next ▶
        </button>
      </div>

      <ToastContainer />
    </div>
  );
}

export default Milk;
