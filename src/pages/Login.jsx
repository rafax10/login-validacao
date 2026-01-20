import Input from "../components/Input";
import Button from "../components/Button";
import { useState } from "react"; 
import { login } from "../services/authService";


function Login() {


  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleLogin(e) {
      if (!email || !password) {
      alert("Preencha todos os campos");
      return;
    }

    e.preventDefault();
    
  

    setEmail("");
    setPassword("");

    try {
    const response = await login(email, password);
    console.log('Login sucesso:', response);
    

  } catch (error) {
    setError(error.message);
  }


  }


  return (
    <main className="login-page">
      <form className="login-card">
        <h1>Login</h1>
      
      <div className='form-group'>
        <Input
          label="Email"
          type="email"
          placeholder="Digite seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>
      <div className='form-group'>
        <Input
          label="Senha"
          type="password"
          placeholder="Digite sua senha"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>

        <Button onClick={handleLogin} text="Entrar" />

    </form>
    </main>
  );
}

export default Login;
