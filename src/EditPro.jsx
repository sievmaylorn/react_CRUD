import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditPro({ products, editProduct }) {
  const { id } = useParams();
  const navigate = useNavigate();

  const productId = Number(id); // Convert id from URL to number

  const product = products.find((p) => p.id === productId);

  // State for form
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [desc, setDesc] = useState("");

  // Only run effect if product exists
  useEffect(() => {
    if (product) {
      setName(product.name ?? ""); // Use ?? "" in case value is undefined
      setPrice(product.price ?? "");
      setDesc(product.desc ?? "");
    }
  }, [product]);

  if (!product) return <div className="container mt-5">Product not found!</div>;

  const handleUpdate = (e) => {
    e.preventDefault();
    editProduct(productId, name, Number(price), desc);
    navigate("/");
  };

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow border-0">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Edit Product</h4>
              <span className="badge bg-light text-primary">ID: {id}</span>
            </div>

            <form className="card-body" onSubmit={handleUpdate}>
              <div className="mb-3">
                <label className="form-label fw-bold">Name</label>
                <input
                  className="form-control"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Price ($)</label>
                <input
                  type="number"
                  className="form-control"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Description</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                />
              </div>

              <div className="d-flex gap-2 mt-4">
                <button type="submit" className="btn btn-primary w-100">
                  Update
                </button>
                <button
                  type="button"
                  className="btn btn-secondary w-100"
                  onClick={() => navigate("/")}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditPro;
