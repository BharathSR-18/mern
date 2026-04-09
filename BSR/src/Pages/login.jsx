import "./Auth.css";

function Login() {
  return (
    <div className="auth-container">
      <form className="auth-form">
        <h2>Login</h2>

        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <button>Login</button>
      </form>
    </div>
  );
}

export default Login;