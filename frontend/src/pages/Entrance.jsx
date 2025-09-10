import { Link } from "react-router-dom";

export default function Entrance() {
  return (
    <div style={{height:'100vh',display:'grid',placeItems:'center',background:'linear-gradient(90deg,#667eea,#764ba2)'}}>
      <div style={{background:'#fff',padding:28,borderRadius:12,boxShadow:'0 12px 30px rgba(0,0,0,0.12)',textAlign:'center',maxWidth:640}}>
        <h1 style={{margin:0,fontSize:32}}>Product Management System</h1>
        <p style={{color:'#555'}}>Manage products quickly — sign up or login to continue.</p>
        <div style={{marginTop:18}}>
          <Link to="/register"><button style={{marginRight:10,padding:'10px 18px',borderRadius:8,background:'#4f46e5',color:'#fff',border:'none'}}>Get Started</button></Link>
          <Link to="/login"><button style={{padding:'10px 18px',borderRadius:8,background:'#e5e7eb',border:'none'}}>Login</button></Link>
        </div>
      </div>
    </div>
  );
}
