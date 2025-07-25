import React, { useEffect, useState } from "react";

import TrackedList from "./TrackedList";
import PriceGraph from "./PriceGraph";

const PriceTrendChart = () => {
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/products")
      .then((res) => res.json())
      .then((data) => {
        const approvedProducts = data.filter(product => product.status === "approved");
        setProducts(approvedProducts);
        setSelected(approvedProducts[0] || null); // যদি কোনো approved না থাকে তাহলে null
      })
      .catch(err => {
        console.error("Error fetching products:", err);
      });
  }, []);

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4">
      <TrackedList products={products} setSelected={setSelected} selected={selected} />
      {selected && <PriceGraph product={selected} />}
    </div>
  );
};

export default PriceTrendChart;
