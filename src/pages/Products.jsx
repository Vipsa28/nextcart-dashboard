import { useEffect, useState } from "react";
import {
  getProducts,
  addProduct,
  deleteProduct,
  updateProduct,
} from "../services/api";
import Papa from "papaparse";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [preview, setPreview] = useState("");
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState("");
  const [csvFile, setCsvFile] = useState(null);

  // Load data
  const fetchData = async () => {
    const { data } = await getProducts();
    setProducts(data);
  };
  useEffect(() => {
    fetchData();
  }, []);

  // ---- CRUD ----
  const handleAdd = async (e) => {
    e.preventDefault();
    if (!name || !price) return;
    await addProduct({
      name,
      price: parseFloat(price),
      image:
        image || `https://via.placeholder.com/150?text=${encodeURIComponent(name)}`,
    });
    resetForm();
    fetchData();
  };

  const handleEdit = (p) => {
    setEditing(p);
    setName(p.name);
    setPrice(p.price);
    setImage(p.image);
    setPreview(p.image);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    await updateProduct(editing.id, { ...editing, name, price, image });
    resetForm();
    fetchData();
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchData();
  };

  const resetForm = () => {
    setEditing(null);
    setName("");
    setPrice("");
    setImage("");
    setPreview("");
  };

  // ---- Image Upload (Base64 from device) ----
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result);
      setPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  // ---- CSV Upload ----
  const handleCsvUpload = (e) => setCsvFile(e.target.files[0]);

  const importCsv = async () => {
    if (!csvFile) return;
    Papa.parse(csvFile, {
      header: true,
      skipEmptyLines: true,
      complete: async (result) => {
        for (const row of result.data) {
          if (!row.name || !row.price) continue;
          await addProduct({
            name: row.name,
            price: parseFloat(row.price),
            category: row.category || "misc",
            image:
              row.image ||
              `https://via.placeholder.com/150?text=${encodeURIComponent(
                row.name
              )}`,
          });
        }
        fetchData();
        setCsvFile(null);
        alert("✅ CSV Imported Successfully!");
      },
    });
  };

  const filtered = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Manage Products</h1>

      {/* Search */}
      <input
        type="text"
        placeholder="Search..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded mb-4 w-1/3"
      />

      {/* Add / Edit Form */}
      <form
        onSubmit={editing ? handleUpdate : handleAdd}
        className="flex flex-wrap gap-3 mb-4 items-center"
      >
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border p-2 rounded w-1/4"
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border p-2 rounded w-1/4"
        />

        {/* Image Upload + Preview */}
        <input
          type="file"
          accept="image/*"
          onChange={handleImageUpload}
          className="border p-2 rounded w-1/4"
        />
        {preview && (
          <img
            src={preview}
            alt="preview"
            className="w-16 h-16 object-cover rounded border"
          />
        )}

        <button
          type="submit"
          className={`px-4 py-2 rounded text-white ${
            editing
              ? "bg-green-600 hover:bg-green-700"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {editing ? "Update" : "Add"}
        </button>

        {editing && (
          <button
            type="button"
            onClick={resetForm}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Cancel
          </button>
        )}
      </form>

      {/* CSV Upload */}
      <div className="flex items-center gap-3 mb-6">
        <input type="file" accept=".csv" onChange={handleCsvUpload} />
        <button
          onClick={importCsv}
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Import CSV
        </button>
      </div>

      {/* Product Table */}
      <table className="w-full bg-white shadow rounded">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-3 text-left">Image</th>
            <th className="p-3 text-left">Name</th>
            <th className="p-3 text-left">Price</th>
            <th className="p-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filtered.length > 0 ? (
            filtered.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="p-3">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="w-16 h-16 object-cover rounded border"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src =
                        "https://via.placeholder.com/150x150.png?text=No+Image";
                    }}
                  />
                </td>
                <td className="p-3">{p.name}</td>
                <td className="p-3">${p.price}</td>
                <td className="p-3 space-x-3">
                  <button
                    onClick={() => handleEdit(p)}
                    className="text-blue-600 hover:underline"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(p.id)}
                    className="text-red-600 hover:underline"
                  >
                    Delete
                  </button>

                  {/* Upload new image per product */}
                  <label className="cursor-pointer text-green-600 hover:underline">
                    Upload Image
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files[0];
                        if (!file) return;
                        const reader = new FileReader();
                        reader.onloadend = async () => {
                          await updateProduct(p.id, { ...p, image: reader.result });
                          fetchData();
                        };
                        reader.readAsDataURL(file);
                      }}
                    />
                  </label>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="4" className="p-4 text-center text-gray-500">
                No products found
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
