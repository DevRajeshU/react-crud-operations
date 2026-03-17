import { useState, useEffect } from "react";
import Form from "./Form";
import Table from "./Table";
import { getProducts, createProduct, updateProduct, deleteProduct } from "./api";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const data = await getProducts();
      setProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    }
  };

  const handleAddClick = () => {
    setCurrentProduct(null);
    setIsFormVisible(true);
  };

  const handleEditClick = (product) => {
    setCurrentProduct(product);
    setIsFormVisible(true);
  };

  const handleDeleteClick = async (id) => {
    try {
      await deleteProduct(id);
      fetchProducts();
    } catch (error) {
      console.error("Error deleting product:", error);
    }
  };

  const handleSaveProduct = async (product) => {
    try {
      if (currentProduct) {
        await updateProduct(currentProduct.id, product);
      } else {
        // manually attach an ID if json-server isn't generating one correctly
        const newProduct = {
          ...product,
          id: String(Math.floor(Math.random() * 1000000))
        };
        await createProduct(newProduct);
      }
      fetchProducts();
      setIsFormVisible(false);
      setCurrentProduct(null);
    } catch (error) {
      console.error("Error saving product:", error);
    }
  };

  const handleCancel = () => {
    setIsFormVisible(false);
    setCurrentProduct(null);
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>React CRUD Operations Demo</h1>
      </header>
      <main className="app-main">
        <div className="toolbar">
          <h2>Product List</h2>
          {!isFormVisible && (
            <button className="btn-add" onClick={handleAddClick}>
              + Add Product
            </button>
          )}
        </div>
        
        {isFormVisible ? (
          <Form
            currentProduct={currentProduct}
            onSave={handleSaveProduct}
            onCancel={handleCancel}
          />
        ) : (
          <Table
            products={products}
            onEdit={handleEditClick}
            onDelete={handleDeleteClick}
          />
        )}
      </main>
    </div>
  );
}

export default App;