// import ProductList from "./components/ProductList";
// import ProductForm from "./components/ProductForm";

// function App() {
//   return (
//     <div style={{ padding: "20px", fontFamily: "Arial" }}>
//       <h1>🛒 Product Management System</h1>
//       <ProductForm />
//       <ProductList />
//     </div>
//   );
// }

// export default App;












import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductForm from "./components/ProductForm"; // your existing form
import ProductList from "./components/ProductList"; // your existing list
import { toast } from "react-toastify";

export default function App() {
  const navigate = useNavigate();
  const [user, setUser] = useState(() => {
    const u = localStorage.getItem("user");
    return u ? JSON.parse(u) : null;
  });

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.info("Logged out");
    navigate("/login");
  };

  return (
    <div style={{padding:20}}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:18}}>
        <h1>Product Management</h1>
        <div>
          {user && <span style={{marginRight:12}}>Welcome, {user.name}</span>}
          <button onClick={logout} style={{padding:'8px 12px'}}>Logout</button>
        </div>
      </div>

      <ProductForm onAdded={() => { /* optionally refresh list via event or state */ }} />
      <ProductList />
    </div>
  );
}
