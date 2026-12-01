import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = React.useState({ email: "", password: "" });
  const [error, setError] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(form.email.trim(), form.password);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="hero-bg-color min-h-[calc(100vh-140px)] flex items-center py-10">
      <div className="container">
        <div className="max-w-md mx-auto bg-white dark:bg-gray-900 rounded-2xl shadow-lg p-6 sm:p-8">
          <h1 className="text-3xl font-bold text-center mb-1">Welcome back</h1>
          <p className="text-center text-gray-500 dark:text-gray-400 mb-6">
            Login to your Shopsy account
          </p>

          <form onSubmit={onSubmit}>
            <label className="text-sm font-semibold" htmlFor="email">Email</label>
            <input id="email" name="email" type="email" value={form.email} onChange={onChange}
              placeholder="you@example.com" className="form-input mt-1" required />

            <label className="text-sm font-semibold" htmlFor="password">Password</label>
            <input id="password" name="password" type="password" value={form.password} onChange={onChange}
              placeholder="Your password" className="form-input mt-1" required />

            {error && <p className="text-sm text-red-500 mb-3">{error}</p>}

            <button type="submit" disabled={loading}
              className="w-full bg-primary text-white py-2 rounded-full cursor-pointer hover:opacity-90 duration-200 disabled:opacity-60">
              {loading ? "Logging in..." : "Login"}
            </button>
          </form>

          <p className="text-center text-sm mt-5">
            New to Shopsy?{" "}
            <Link to="/register" className="text-primary font-semibold hover:underline">
              Create an account
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Login;
