// import { useState } from "react";
// import api from "../api";

// function ProductForm() {
//   const [name, setName] = useState("");
//   const [price, setPrice] = useState("");

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await api.post("/products", { name, price });
//       alert("✅ Product added!");
//       setName("");
//       setPrice("");
//     } catch (err) {
//       console.error(err);
//       alert("❌ Error adding product");
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
//       <input
//         type="text"
//         placeholder="Product Name"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         required
//       />
//       <input
//         type="number"
//         placeholder="Price"
//         value={price}
//         onChange={(e) => setPrice(e.target.value)}
//         required
//       />
//       <button type="submit">Add Product</button>
//     </form>
//   );
// }

// export default ProductForm;








// import { useState } from "react";
// import api from "../api";
// import { toast } from "react-toastify";

// function ProductForm({ onAdded }) {
//   const [form, setForm] = useState({
//     name: "",
//     price: "",
//     description: "",
//     category: "",
//   });

//   const onChange = (e) =>
//     setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await api.post("/products", form);
//       toast.success("✅ Product added!");
//       setForm({ name: "", price: "", description: "", category: "" });
//       if (onAdded) onAdded(); // trigger refresh in parent
//     } catch (err) {
//       console.error(err);
//       if (err.response?.status === 401) {
//         toast.error("❌ Please login first!");
//       } else {
//         toast.error("❌ Error adding product");
//       }
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
//       <input
//         type="text"
//         name="name"
//         placeholder="Product Name"
//         value={form.name}
//         onChange={onChange}
//         required
//       />
//       <input
//         type="number"
//         name="price"
//         placeholder="Price"
//         value={form.price}
//         onChange={onChange}
//         required
//       />
//       <input
//         type="text"
//         name="description"
//         placeholder="Description"
//         value={form.description}
//         onChange={onChange}
//       />
//       <input
//         type="text"
//         name="category"
//         placeholder="Category"
//         value={form.category}
//         onChange={onChange}
//       />
//       <button type="submit">Add Product</button>
//     </form>
//   );
// }

// export default ProductForm;









// import { useState } from "react";
// import api from "../api";
// import { toast } from "react-toastify";

// function ProductForm({ onAdded }) {
//   const [form, setForm] = useState({
//     name: "",
//     price: "",
//     description: "",
//     category: "",
//   });

//   const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await api.post("/products", form);
//       toast.success("✅ Product added!");
//       setForm({ name: "", price: "", description: "", category: "" });
//       if (onAdded) onAdded();
//     } catch (err) {
//       console.error(err);
//       if (err.response?.status === 401) {
//         toast.error("❌ Please login first!");
//       } else {
//         toast.error("❌ Error adding product");
//       }
//     }
//   };

//   return (
//     <form
//       onSubmit={handleSubmit}
//       style={{
//         width: "100%",          // take full width
//         display: "grid",
//         gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", // responsive grid
//         gap: "12px",
//         padding: "20px",
//         background: "#fff",
//         marginBottom: "20px",
//         borderBottom: "2px solid #eee",
//       }}
//     >
//       <input
//         type="text"
//         name="name"
//         placeholder="Product Name"
//         value={form.name}
//         onChange={onChange}
//         required
//         style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
//       />
//       <input
//         type="number"
//         name="price"
//         placeholder="Price"
//         value={form.price}
//         onChange={onChange}
//         required
//         style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
//       />
//       <input
//         type="text"
//         name="description"
//         placeholder="Description"
//         value={form.description}
//         onChange={onChange}
//         style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
//       />
//       <input
//         type="text"
//         name="category"
//         placeholder="Category"
//         value={form.category}
//         onChange={onChange}
//         style={{ padding: "10px", borderRadius: "6px", border: "1px solid #ccc" }}
//       />
//       <button
//         type="submit"
//         style={{
//           padding: "12px",
//           background: "#4f46e5",
//           color: "#fff",
//           border: "none",
//           borderRadius: "6px",
//           fontWeight: "bold",
//           gridColumn: "1 / -1", // button spans full width
//         }}
//       >
//         ➕ Add Product
//       </button>
//     </form>
//   );
// }

// export default ProductForm;











import { useState } from "react";
import api from "../api";
import { toast } from "react-toastify";

function ProductForm({ onAdded }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!name.trim()) {
      toast.error("Product name is required");
      return;
    }
    if (price <= 0) {
      toast.error("Price must be greater than 0");
      return;
    }

    try {
      await api.post("/products", { name, price });
      toast.success("✅ Product added!");
      setName("");
      setPrice("");
      if (onAdded) onAdded();
    } catch (err) {
      toast.error("❌ Error adding product");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Product Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />
      <button type="submit">Add Product</button>
    </form>
  );
}

export default ProductForm;
