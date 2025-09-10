// import { useEffect, useState } from "react";
// import api from "../api";

// function ProductList() {
//   const [products, setProducts] = useState([]);

//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const res = await api.get("/products");
//         setProducts(res.data);
//       } catch (err) {
//         console.error(err);
//       }
//     };
//     fetchProducts();
//   }, []);

//   return (
//     <div>
//       <h2>📋 Product List</h2>
//       <ul>
//         {products.map((p) => (
//           <li key={p._id}>
//             {p.name} - 💲{p.price}
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// export default ProductList;









// import { useEffect, useState } from "react";
// import api from "../api";
// import { toast } from "react-toastify";

// function ProductList() {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");

//   // Fetch products
//   const fetchProducts = async () => {
//     try {
//       const { data } = await api.get("/products");
//       setProducts(data);
//     } catch (err) {
//       toast.error("❌ Error fetching products");
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   // Delete product
//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;
//     try {
//       await api.delete(`/products/${id}`);
//       toast.success("🗑️ Product deleted");
//       fetchProducts();
//     } catch (err) {
//       toast.error("❌ Error deleting product");
//     }
//   };

//   // Search filter
//   const filteredProducts = products.filter((p) =>
//     p.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div
//       style={{
//         maxWidth: "900px",
//         margin: "20px auto",
//         padding: "20px",
//         background: "#fff",
//         borderRadius: "10px",
//         boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
//       }}
//     >
//       <h2 style={{ marginTop: 0, marginBottom: "15px" }}>📦 Product List</h2>

//       {/* Search box */}
//       <input
//         type="text"
//         placeholder="🔍 Search by product name"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         style={{
//           width: "100%",
//           padding: "10px",
//           marginBottom: "15px",
//           borderRadius: "6px",
//           border: "1px solid #ccc",
//         }}
//       />

//       {/* Responsive table */}
//       <div style={{ overflowX: "auto" }}>
//         <table
//           style={{
//             width: "100%",
//             borderCollapse: "collapse",
//             textAlign: "left",
//           }}
//         >
//           <thead>
//             <tr style={{ background: "#f3f4f6" }}>
//               <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Name</th>
//               <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Price</th>
//               <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Category</th>
//               <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredProducts.length > 0 ? (
//               filteredProducts.map((p) => (
//                 <tr key={p._id}>
//                   <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
//                     {p.name}
//                   </td>
//                   <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
//                     ₹{p.price}
//                   </td>
//                   <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
//                     {p.category || "-"}
//                   </td>
//                   <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
//                     <button
//                       onClick={() => handleDelete(p._id)}
//                       style={{
//                         padding: "6px 12px",
//                         background: "#ef4444",
//                         color: "#fff",
//                         border: "none",
//                         borderRadius: "6px",
//                         cursor: "pointer",
//                       }}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="4" style={{ padding: "10px", textAlign: "center" }}>
//                   No products found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default ProductList;










// import { useEffect, useState } from "react";
// import api from "../api";
// import { toast } from "react-toastify";

// function ProductList() {
//   const [products, setProducts] = useState([]);
//   const [search, setSearch] = useState("");

//   const fetchProducts = async () => {
//     try {
//       const { data } = await api.get("/products");
//       setProducts(data);
//     } catch (err) {
//       toast.error("❌ Error fetching products");
//     }
//   };

//   useEffect(() => {
//     fetchProducts();
//   }, []);

//   const handleDelete = async (id) => {
//     if (!window.confirm("Are you sure you want to delete this product?")) return;
//     try {
//       await api.delete(`/products/${id}`);
//       toast.success("🗑️ Product deleted");
//       fetchProducts();
//     } catch (err) {
//       toast.error("❌ Error deleting product");
//     }
//   };

//   const filteredProducts = products.filter((p) =>
//     p.name.toLowerCase().includes(search.toLowerCase())
//   );

//   return (
//     <div style={{ width: "100%", padding: "20px" }}>
//       <h2 style={{ marginTop: 0, marginBottom: "15px" }}>📦 Product List</h2>

//       {/* Search box */}
//       <input
//         type="text"
//         placeholder="🔍 Search by product name"
//         value={search}
//         onChange={(e) => setSearch(e.target.value)}
//         style={{
//           width: "100%",
//           padding: "10px",
//           marginBottom: "15px",
//           borderRadius: "6px",
//           border: "1px solid #ccc",
//         }}
//       />

//       {/* Table */}
//       <div style={{ overflowX: "auto" }}>
//         <table
//           style={{
//             width: "100%",
//             borderCollapse: "collapse",
//             textAlign: "left",
//           }}
//         >
//           <thead>
//             <tr style={{ background: "#f3f4f6" }}>
//               <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Name</th>
//               <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Price</th>
//               <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Category</th>
//               <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Actions</th>
//             </tr>
//           </thead>
//           <tbody>
//             {filteredProducts.length > 0 ? (
//               filteredProducts.map((p) => (
//                 <tr key={p._id}>
//                   <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>{p.name}</td>
//                   <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>₹{p.price}</td>
//                   <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
//                     {p.category || "-"}
//                   </td>
//                   <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
//                     <button
//                       onClick={() => handleDelete(p._id)}
//                       style={{
//                         padding: "6px 12px",
//                         background: "#ef4444",
//                         color: "#fff",
//                         border: "none",
//                         borderRadius: "6px",
//                         cursor: "pointer",
//                       }}
//                     >
//                       Delete
//                     </button>
//                   </td>
//                 </tr>
//               ))
//             ) : (
//               <tr>
//                 <td colSpan="4" style={{ padding: "10px", textAlign: "center" }}>
//                   No products found
//                 </td>
//               </tr>
//             )}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   );
// }

// export default ProductList;












import { useEffect, useState } from "react";
import api from "../api";
import { toast } from "react-toastify";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", price: "", description: "", category: "" });

  // Fetch products
  const fetchProducts = async () => {
    try {
      const { data } = await api.get("/products");
      setProducts(data);
    } catch (err) {
      toast.error("❌ Error fetching products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Delete product
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      await api.delete(`/products/${id}`);
      toast.success("🗑️ Product deleted");
      fetchProducts();
    } catch (err) {
      toast.error("❌ Error deleting product");
    }
  };

  // Start editing
  const startEdit = (product) => {
    setEditingProduct(product._id);
    setEditForm({
      name: product.name,
      price: product.price,
      description: product.description || "",
      category: product.category || "",
    });
  };

  // Cancel editing
  const cancelEdit = () => {
    setEditingProduct(null);
    setEditForm({ name: "", price: "", description: "", category: "" });
  };

  // Save updated product
  const handleUpdate = async (id) => {
  if (!editForm.name.trim()) {
    toast.error("Name cannot be empty");
    return;
  }
  if (editForm.price <= 0) {
    toast.error("Price must be greater than 0");
    return;
  }

  try {
    await api.put(`/products/${id}`, editForm);
    toast.success("✅ Product updated");
    setEditingProduct(null);
    fetchProducts();
  } catch (err) {
    toast.error("❌ Error updating product");
  }
};

nd
  // Search filter
  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ width: "100%", padding: "20px" }}>
      <h2 style={{ marginTop: 0, marginBottom: "15px" }}>📦 Product List</h2>

      {/* Search box */}
      <input
        type="text"
        placeholder="🔍 Search by product name"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "15px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      {/* Table */}
      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            textAlign: "left",
          }}
        >
          <thead>
            <tr style={{ background: "#f3f4f6" }}>
              <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Name</th>
              <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Price</th>
              <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Category</th>
              <th style={{ padding: "10px", borderBottom: "1px solid #ddd" }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredProducts.length > 0 ? (
              filteredProducts.map((p) => (
                <tr key={p._id}>
                  <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
                    {editingProduct === p._id ? (
                      <input
                        type="text"
                        value={editForm.name}
                        onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      />
                    ) : (
                      p.name
                    )}
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
                    {editingProduct === p._id ? (
                      <input
                        type="number"
                        value={editForm.price}
                        onChange={(e) => setEditForm({ ...editForm, price: e.target.value })}
                      />
                    ) : (
                      `₹${p.price}`
                    )}
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
                    {editingProduct === p._id ? (
                      <input
                        type="text"
                        value={editForm.category}
                        onChange={(e) => setEditForm({ ...editForm, category: e.target.value })}
                      />
                    ) : (
                      p.category || "-"
                    )}
                  </td>
                  <td style={{ padding: "10px", borderBottom: "1px solid #eee" }}>
                    {editingProduct === p._id ? (
                      <>
                        <button
                          onClick={() => handleUpdate(p._id)}
                          style={{
                            padding: "6px 12px",
                            background: "#10b981",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                            marginRight: "6px",
                          }}
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          style={{
                            padding: "6px 12px",
                            background: "#9ca3af",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                          }}
                        >
                          Cancel
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                          onClick={() => startEdit(p)}
                          style={{
                            padding: "6px 12px",
                            background: "#3b82f6",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                            marginRight: "6px",
                          }}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(p._id)}
                          style={{
                            padding: "6px 12px",
                            background: "#ef4444",
                            color: "#fff",
                            border: "none",
                            borderRadius: "6px",
                          }}
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ padding: "10px", textAlign: "center" }}>
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default ProductList;
