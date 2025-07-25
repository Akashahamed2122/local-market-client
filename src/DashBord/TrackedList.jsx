const TrackedList = ({ products, setSelected, selected }) => {
  return (
    <div className="w-full md:w-1/4 bg-base-200 p-4 rounded">
      <h2 className="text-lg font-bold mb-2">Tracked Items</h2>
      <ul className="space-y-2">
        {products.map((product) => (
          <li
            key={product._id}
            onClick={() => setSelected(product)}
            className={`p-2 cursor-pointer rounded ${
              selected._id === product._id ? "bg-blue-100" : "hover:bg-base-300"
            }`}
          >
            🥕 {product.itemName}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TrackedList;
