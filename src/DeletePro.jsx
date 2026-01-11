import { useState } from "react";

function DeletePro({ index, deleteProduct }) {
  const [show, setShow] = useState(false);

  return (
    <>
      <button className="btn btn-danger btn-sm" onClick={() => setShow(true)}>
        Delete
      </button>

      {show && (
        <div 
          className="modal fade show d-block" 
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          role="dialog"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content shadow">
              <div className="modal-header bg-danger text-white">
                <h5 className="modal-title">Confirm Delete</h5>
                {/* --- Added X Button --- */}
                <button 
                  type="button" 
                  className="btn-close btn-close-white" 
                  aria-label="Close"
                  onClick={() => setShow(false)}
                ></button>
                {/* ---------------------- */}
              </div>
              <div className="modal-body text-center py-4">
                <p className="fs-5">Are you sure you want to delete this?</p>
              </div>
              <div className="modal-footer justify-content-center border-0">
                <button className="btn btn-secondary" onClick={() => setShow(false)}>
                  No, Cancel
                </button>
                <button 
                  className="btn btn-danger px-4" 
                  onClick={() => { deleteProduct(index); setShow(false); }}
                >
                  Yes, Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default DeletePro;