import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/"); // ide na Home
    } catch (error) {
      alert("Pogrešan email ili lozinka");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center">
      <form onSubmit={handleLogin} className="p-10 bg-white rounded-xl">
        <h1 className="text-2xl mb-6">Login</h1>
        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-2 border"
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 p-2 border"
          onChange={(e) => setPassword(e.target.value)}
        />
        <button className="w-full bg-black text-white p-2">Login</button>
      </form>
    </div>
  );
}

export default Login;


