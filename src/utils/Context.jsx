import React, { createContext, useState, useEffect } from "react";

export const ProductContext = createContext();

const Context = ({ children }) => {
  const [product, setProduct] = useState(
    JSON.parse(localStorage.getItem("product")) || [],
  );


  useEffect(() => {
    localStorage.setItem("product", JSON.stringify(product));
  }, [product]);

  return (
    <div>
      <ProductContext.Provider value={{ product, setProduct }}>
        {children}
      </ProductContext.Provider>
    </div>
  );
};

export default Context;
