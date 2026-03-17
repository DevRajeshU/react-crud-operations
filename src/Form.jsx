import { useState, useEffect } from "react";

function Form({ currentProduct, onSave, onCancel }) {
  const [product, setProduct] = useState({ name: "", category: "", price: "" });

  useEffect(() => {
    if (currentProduct) {
      setProduct(currentProduct);
    } else {
      setProduct({ name: "", category: "", price: "" });
    }
  }, [currentProduct]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProduct((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting product:", product);
    if (!product.name || !product.category || !product.price) {
        console.error("Validation failed! Missing fields.");
        return;
    }
    onSave(product);
    setProduct({ name: "", category: "", price: "" });
  };

  return (
    <div className="form-container">
      <h2>{currentProduct ? "Edit Product" : "Add Product"}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            value={product.name}
            onChange={handleChange}
            required
            placeholder="e.g. iPhone 15"
          />
        </div>
        <div className="form-group">
          <label>Category:</label>
          <input
            type="text"
            name="category"
            value={product.category}
            onChange={handleChange}
            required
            placeholder="e.g. Electronics"
          />
        </div>
        <div className="form-group">
          <label>Price:</label>
          <input
            type="number"
            name="price"
            value={product.price}
            onChange={handleChange}
            required
            placeholder="e.g. 999"
          />
        </div>
        <div className="form-actions">
          <button type="submit" className="btn-save">
            {currentProduct ? "Update" : "Save"}
          </button>
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default Form;