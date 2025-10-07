import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

function CreateProduct() {
  const [open, setOpen] = useState(false);
  const [product, setProduct] = useState({
    name: "",
    image: "",
    description: "",
    price: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setProduct({ ...product, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    try {
      const existing = JSON.parse(localStorage.getItem("products")) || [];
      const updated = [...existing, product];
      localStorage.setItem("products", JSON.stringify(updated));

      Swal.fire({
        icon: "success",
        title: "Product Created!",
        text: "Saved successfully to localStorage",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 2500,
        timerProgressBar: true,
        background: "#fff",
        customClass: { popup: "z-[9999]" }, 
      }).then(() => {
        setProduct({ name: "", image: "", description: "", price: "" });
        setOpen(false);
        navigate("/nav"); 
      });
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Error!",
        text: "Failed to save product. Try again.",
        toast: true,
        position: "top-end",
        showConfirmButton: false,
        timer: 3000,
        timerProgressBar: true,
        customClass: { popup: "z-[9999]" },
      });
    }
  };

  return (
    <div className="p-6">
      <button
        onClick={() => setOpen(true)}
        className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
      >
        Create Product
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl w-full max-w-md shadow-lg">
            <h2 className="text-xl font-semibold mb-4 text-gray-800">
              Create Product
            </h2>

            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="text"
                name="name"
                value={product.name}
                onChange={handleChange}
                placeholder="Product Name"
                className="w-full border p-2 rounded-lg"
                required
              />
              <input
                type="text"
                name="image"
                value={product.image}
                onChange={handleChange}
                placeholder="Image URL"
                className="w-full border p-2 rounded-lg"
                required
              />
              <textarea
                name="description"
                value={product.description}
                onChange={handleChange}
                placeholder="Description"
                className="w-full border p-2 rounded-lg"
                rows="3"
                required
              ></textarea>
              <input
                type="number"
                name="price"
                value={product.price}
                onChange={handleChange}
                placeholder="Price"
                className="w-full border p-2 rounded-lg"
                required
              />

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="px-4 py-2 border rounded-lg hover:bg-gray-100"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                >
                  Create
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default CreateProduct;
