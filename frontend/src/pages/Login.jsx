// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api";
// import { toast } from "react-toastify";

// export default function Login() {
//   const [form, setForm] = useState({ email: "", password: "" });
//   const nav = useNavigate();

//   const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.email || !form.password) {
//       toast.error("Email & password required");
//       return;
//     }
//     try {
//       const { data } = await api.post("/auth/login", form);
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("user", JSON.stringify(data.user));
//       toast.success("Login successful");
//       nav("/products");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Login failed");
//     }
//   };

//   return (
//     <div style={{display:'grid',placeItems:'center',height:'100vh',background:'#eef2ff'}}>
//       <form onSubmit={onSubmit} style={{width:360,background:'#fff',padding:24,borderRadius:8,boxShadow:'0 8px 20px rgba(0,0,0,0.08)'}}>
//         <h2 style={{marginTop:0}}>Login</h2>
//         <input name="email" placeholder="Email" value={form.email} onChange={onChange} style={{width:'100%',padding:8,marginBottom:8}}/>
//         <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} style={{width:'100%',padding:8,marginBottom:12}}/>
//         <button type="submit" style={{width:'100%',padding:10,background:'#2563eb',color:'#fff',border:'none',borderRadius:6}}>Login</button>
//       </form>
//     </div>
//   );
// }








import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!form.email.includes("@")) return "Invalid email address";
    if (!form.password) return "Password is required";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const error = validateForm();
    if (error) {
      toast.error(error);
      return;
    }

    try {
      const { data } = await api.post("/users/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success("✅ Login successful!");
      navigate("/products");
    } catch (err) {
      toast.error("❌ Login failed");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <button type="submit">Login</button>
      </form>
    </div>
  );
}
