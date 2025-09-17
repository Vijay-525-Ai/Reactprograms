import React from "react";
import { useNavigate } from "react-router-dom";
import "./Categories.css"; // Create this file for custom styles

const Categories = () => {
  const navigate = useNavigate();

  const categories = [
    {
      name: "Veg",
      description: "Fresh vegetables straight from the farm.",
      image: "/images/carrot.jpeg",
      path: "/Veg",
    },
    {
      name: "Non-Veg",
      description: "High-quality meat and seafood delivered fresh.",
      image: "/images/chicken.jpeg",
      path: "/NonVeg",
    },
    {
      name: "Chocolates",
      description: "Delicious chocolates and sweet treats.",
      image: "/images/dairymilk.jpeg",
      path: "/Chocolate",
    },
    {
      name: "Milk Products",
      description: "Fresh milk, cheese, butter, and more.",
      image: "/images/butterscotch.jpeg",
      path: "/Milk",
    },
  ];

  return (
    <div className="categories-container">
      <h1 className="categories-title">Browse Categories</h1>
      <div className="categories-grid">
        {categories.map((cat) => (
          <div
            className="category-card"
            key={cat.name}
            onClick={() => navigate(cat.path)}
          >
            <img src={cat.image} alt={cat.name} className="category-img" />
            <h2>{cat.name}</h2>
            <p>{cat.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
