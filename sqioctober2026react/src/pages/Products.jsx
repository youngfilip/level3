import React from "react";
import Nav from "../components/Nav";
import Fetch from "../hooks/Fetch";
import "./Products.css";

const Products = () => {
  return (
    <>
      <Nav />
      <main className="products-page">
        <Fetch />
      </main>
    </>
  );
};

export default Products;