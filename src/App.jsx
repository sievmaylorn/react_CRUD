import { Link, useNavigate } from "react-router-dom";
import DeletePro from "./DeletePro";

function App({ products, deleteProduct }) {
  const navigate = useNavigate();

  return (
    <div className="container mt-5">
      <div className="card shadow-sm border-0">
        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
          <h2 className="h4 mb-0 fw-bold"> Product List</h2>
          <Link to="/add" className="btn btn-success">
            <i className="bi bi-plus-lg"></i> Add
          </Link>
        </div>
        <div className="card-body p-0">
          <div className="table-responsive">
            <table className="table table-hover mb-0">
              <thead className="table-light">
                <tr>
                  <th className="px-4">#</th>
                  <th>Product</th>
                  <th>Description</th>
                  <th>Price</th>
                  <th className="text-end px-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.length > 0 ? (
                  products.map((p, i) => (
                    <tr key={i} className="align-middle">
                      <td className="px-4 text-muted">{i + 1}</td>
                      <td><strong>{p.name}</strong></td>
                      <td>
                        <div className="text-truncate text-muted" style={{ maxWidth: "250px" }}>
                          {p.desc}
                        </div>
                      </td>
                      <td><span className="badge bg-light text-dark border">${p.price}</span></td>
                      <td className="text-end px-4">
                        <button 
                          className="btn btn-warning btn-sm me-2" 
                          onClick={() => navigate(`/edit/${i+1}`)}
                        >
                          Edit
                        </button>
                        <DeletePro index={i} deleteProduct={deleteProduct} />
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr><td colSpan="5" className="text-center py-5">No products found.</td></tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
export default App;