// import { useState } from "react";
// import { useNavigate } from "react-router-dom";
// import api from "../api";
// import { toast } from "react-toastify";

// export default function Register() {
//   const [form, setForm] = useState({ name: "", email: "", password: "" });
//   const nav = useNavigate();

//   const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const onSubmit = async (e) => {
//     e.preventDefault();
//     if (!form.name || !form.email || !form.password) {
//       toast.error("All fields required");
//       return;
//     }
//     try {
//       const { data } = await api.post("/auth/register", form);
//       localStorage.setItem("token", data.token);
//       localStorage.setItem("user", JSON.stringify(data.user));
//       toast.success("Registration successful");
//       nav("/products");
//     } catch (err) {
//       toast.error(err.response?.data?.message || "Registration failed");
//     }
//   };

//   return (
//     <div style={{display:'grid',placeItems:'center',height:'100vh',background:'#f3f4f6'}}>
//       <form onSubmit={onSubmit} style={{width:360,background:'#fff',padding:24,borderRadius:8,boxShadow:'0 8px 20px rgba(0,0,0,0.08)'}}>
//         <h2 style={{marginTop:0}}>Create account</h2>
//         <input name="name" placeholder="Full name" value={form.name} onChange={onChange} style={{width:'100%',padding:8,marginBottom:8}}/>
//         <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} style={{width:'100%',padding:8,marginBottom:8}}/>
//         <input name="password" type="password" placeholder="Password" value={form.password} onChange={onChange} style={{width:'100%',padding:8,marginBottom:12}}/>
//         <button type="submit" style={{width:'100%',padding:10,background:'#10b981',color:'#fff',border:'none',borderRadius:6}}>Register</button>
//       </form>
//     </div>
//   );
// }








import { useState } from "react";
import api from "../api";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", confirmPassword: "" });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validateForm = () => {
    if (!form.name.trim()) return "Name is required";
    if (!form.email.includes("@")) return "Invalid email address";
    if (form.password.length < 6) return "Password must be at least 6 characters";
    if (form.password !== form.confirmPassword) return "Passwords do not match";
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
      await api.post("/users/register", form);
      toast.success("✅ Registered successfully!");
      navigate("/login");
    } catch (err) {
      toast.error("❌ Registration failed");
    }
  };

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />
        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={form.confirmPassword}
          onChange={handleChange}
          required
        />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}
