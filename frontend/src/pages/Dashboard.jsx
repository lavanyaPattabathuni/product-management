// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import ProductForm from "../components/ProductForm";
// import ProductList from "../components/ProductList";
// import { toast } from "react-toastify";

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(() => {
//     const u = localStorage.getItem("user");
//     return u ? JSON.parse(u) : null;
//   });

//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       navigate("/login");
//     }
//   }, [navigate]);

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     toast.info("Logged out");
//     navigate("/login");
//   };

//   return (
//     <div style={{ width: "100%", minHeight: "100vh", background: "#f3f4f6" }}>
//       {/* Header */}
//       <header
//         style={{
//           background: "#4f46e5",
//           color: "#fff",
//           padding: "15px 20px",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         <h1 style={{ margin: 0 }}>🛒 Product Management</h1>
//         <div>
//           {user && <span style={{ marginRight: "15px" }}>Welcome, {user.name}</span>}
//           <button
//             onClick={logout}
//             style={{
//               padding: "8px 14px",
//               background: "#ef4444",
//               border: "none",
//               borderRadius: "6px",
//               color: "#fff",
//               cursor: "pointer",
//             }}
//           >
//             Logout
//           </button>
//         </div>
//       </header>

//       {/* Main Content */}
//       <main style={{ padding: "20px" }}>
//         {/* Product Form */}
//         <ProductForm onAdded={() => {}} />

//         {/* Product List */}
//         <ProductList />
//       </main>
//     </div>
//   );
// }





// import { useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import ProductForm from "../components/ProductForm";
// import ProductList from "../components/ProductList";
// import { toast } from "react-toastify";

// export default function Dashboard() {
//   const navigate = useNavigate();
//   const [user, setUser] = useState(() => {
//     const u = localStorage.getItem("user");
//     return u ? JSON.parse(u) : null;
//   });

//   // Check authentication
//   useEffect(() => {
//     const token = localStorage.getItem("token");
//     if (!token) {
//       navigate("/login"); // redirect to login if no token
//     }
//   }, [navigate]);

//   const logout = () => {
//     localStorage.removeItem("token");
//     localStorage.removeItem("user");
//     toast.info("Logged out");
//     navigate("/login");
//   };

//   return (
//     <div style={{ width: "100%", minHeight: "100vh", background: "#f9fafb" }}>
//       {/* Header */}
//       <header
//         style={{
//           background: "#4f46e5",
//           color: "#fff",
//           padding: "15px 20px",
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//         }}
//       >
//         <h1 style={{ margin: 0 }}>🛒 Product Management System</h1>
//         <div>
//           {user && <span style={{ marginRight: "10px" }}>Welcome, {user.name}</span>}
//           <button
//             onClick={logout}
//             style={{
//               padding: "6px 12px",
//               background: "#ef4444",
//               color: "#fff",
//               border: "none",
//               borderRadius: "6px",
//               cursor: "pointer",
//             }}
//           >
//             Logout
//           </button>
//         </div>
//       </header>

//       {/* Main Section */}
//       <main style={{ padding: "20px" }}>
//         {/* Product Form */}
//         <ProductForm onAdded={() => {}} />

//         {/* Product List */}
//         <ProductList />
//       </main>
//     </div>
//   );
// }






// export default function Dashboard() {
//   return (
//     <div style={{ padding: "50px", fontSize: "24px", textAlign: "center" }}>
//       ✅ Dashboard Loaded!
//     </div>
//   );
// }






import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "../components/ProductForm";
import ProductList from "../components/ProductList";
import { toast } from "react-toastify";

export default function Dashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("user");
    return u ? JSON.parse(u) : null;
  });

  // Check authentication
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/login"); // redirect if not logged in
    }
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.info("Logged out");
    navigate("/login");
  };

  return (
    <div style={{ width: "100%", minHeight: "100vh", background: "#f9fafb" }}>
      {/* Header */}
      <header
        style={{
          background: "#4f46e5",
          color: "#fff",
          padding: "15px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h1 style={{ margin: 0 }}>🛒 Product Management System</h1>
        <div>
          {user && <span style={{ marginRight: "10px" }}>Welcome, {user.name}</span>}
          <button
            onClick={logout}
            style={{
              padding: "6px 12px",
              background: "#ef4444",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      </header>

      {/* Main Section */}
      <main style={{ padding: "20px" }}>
        {/* Product Form */}
        <section
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            marginBottom: "20px",
          }}
        >
          <h2 style={{ marginTop: 0 }}>➕ Add Product</h2>
          <ProductForm onAdded={() => {}} />
        </section>

        {/* Product List */}
        <section
          style={{
            background: "#fff",
            padding: "20px",
            borderRadius: "8px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <h2 style={{ marginTop: 0 }}>📦 Product List</h2>
          <ProductList />
        </section>
      </main>
    </div>
  );
}

