import { Link } from "react-router-dom";

export default function App({ products, deleteProduct }) {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Product List</h2>
      <Link to="/add" className="btn btn-success mb-3">
        Add New Product
      </Link>
      <table className="table table-bordered">
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Price ($)</th>
            <th>Description</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id}>
              <td>{p.id}</td>
              <td>{p.name}</td>
              <td>{p.price}</td>
              <td>{p.desc}</td>
              <td className="d-flex gap-2">
                <Link to={`/edit/${p.id}`} className="btn btn-primary btn-sm">
                  Edit
                </Link>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteProduct(p.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
          {products.length === 0 && (
            <tr>
              <td colSpan="5" className="text-center">
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
