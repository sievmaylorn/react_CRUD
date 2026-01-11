import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

function EditPro({ products, editProduct }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products[id];

  const [name, setName] = useState(product?.name || "");
  const [price, setPrice] = useState(product?.price || "");
  const [desc, setDesc] = useState(product?.desc || "");

  const handleUpdate = (e) => {
    e.preventDefault();
    editProduct(Number(id), name, Number(price), desc);
    navigate("/");
  };

  if (!product) return <div className="container mt-5">Product not found!</div>;

  return (
    <div className="container mt-5">
      <div className="row justify-content-center">
        <div className="col-md-6">
          <div className="card shadow border-0">
            <div className="card-header bg-primary text-white d-flex justify-content-between align-items-center">
              <h4 className="mb-0">Edit Product</h4>
              {/* This displays the ID in the header */}
              <span className="badge bg-light text-primary">ID: {Number(id) + 1}</span>
            </div>
            
            <form className="card-body" onSubmit={handleUpdate}>
              {/* Alternative: Text show inside the form */}
              <p className="text-muted small mb-3">
                   <p>Editing ID : <strong>#{Number(id) + 1}</strong></p>
              </p>

              <div className="mb-3">
                <label className="form-label fw-bold">Name</label>
                <input 
                  className="form-control text-muted" 
                  value={name} 
                  onChange={(e) => setName(e.target.value)} 
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label fw-bold">Price ($)</label>
                <input 
                  type="number" 
                  className="form-control text-muted" 
                  value={price} 
                  onChange={(e) => setPrice(e.target.value)} 
                />
              </div>

              <div className="mb-3">
                <label className="form-label fw-bold">Description</label>
                <textarea 
                  className="form-control text-muted" 
                  rows="3" 
                  value={desc} 
                  onChange={(e) => setDesc(e.target.value)} 
                />
              </div>

              <div className="d-flex gap-2 mt-4">
                <button type="submit" className="btn btn-primary w-100">Update</button>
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