import React, { useEffect, useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

export default function AllProduct() {
  const [products, setProducts] = useState([]);
  const [edit, setEdit] = useState(null);
  const [form, setForm] = useState({ name: "", image: "", description: "", price: "" });

  useEffect(() => {
    setProducts(JSON.parse(localStorage.getItem("products")) || []);
  }, []);

  const save = (next) => {
    localStorage.setItem("products", JSON.stringify(next));
    setProducts(next);
  };

  const del = (i) => {
    if (!confirm("Delete this product?")) return;
    save(products.filter((_, idx) => idx !== i));
  };

  const openEdit = (i) => {
    setForm({ ...products[i] });
    setEdit(i);
  };

  const submitEdit = (e) => {
    e.preventDefault();
    const next = products.slice();
    next[edit] = { ...form, price: Number(form.price) };
    save(next);
    setEdit(null);
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-6">All Products</h2>

      {!products.length ? (
        <p className="text-gray-500">No products found.</p>
      ) : (
        <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, i) => (
            <div
              key={i}
              className="bg-white rounded-xl shadow hover:shadow-lg transition-all p-4 flex flex-col"
            >
              <div className="h-52 mb-3 rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-full h-full object-cover object-center transition-transform duration-300 hover:scale-105"
                  onError={(e) => (e.target.src = "/no-image.jpg")}
                />
              </div>
              <h3 className="font-semibold text-lg truncate">{p.name}</h3>
              <p className="text-sm text-gray-600 flex-1 my-2 line-clamp-2">{p.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-green-600 font-semibold text-base">₨ {p.price}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => openEdit(i)}
                    className="p-2 rounded-full border hover:bg-blue-600 hover:text-white transition"
                    title="Edit"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => del(i)}
                    className="p-2 rounded-full border hover:bg-red-600 hover:text-white transition"
                    title="Delete"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Modal */}
      {edit !== null && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={submitEdit}
            className="bg-white p-5 rounded-xl w-full max-w-md shadow-lg"
          >
            <h3 className="text-lg font-semibold mb-3">Edit Product</h3>
            <input
              name="name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border p-2 rounded mb-2"
              placeholder="Name"
              required
            />
            <input
              name="image"
              value={form.image}
              onChange={(e) => setForm({ ...form, image: e.target.value })}
              className="w-full border p-2 rounded mb-2"
              placeholder="Image URL"
              required
            />
            <textarea
              name="description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              className="w-full border p-2 rounded mb-2"
              rows="3"
              placeholder="Description"
              required
            />
            <input
              name="price"
              type="number"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className="w-full border p-2 rounded mb-4"
              placeholder="Price"
              required
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEdit(null)}
                className="px-3 py-1 border rounded hover:bg-gray-100"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-3 py-1 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
