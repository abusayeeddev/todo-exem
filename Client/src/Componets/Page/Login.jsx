
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, ArrowRight } from "lucide-react";
import Button from "../Common/Button";
import Input from "../Common/Input";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter your email and password.");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8f6] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-[#e8ebe6] bg-white p-8 shadow-sm">
        <Link to="/" className="text-2xl font-bold tracking-tight text-[#526b55]">
          northstar<span className="text-[#20231f]">.</span>
        </Link>

        <div className="mt-10">
          <p className="text-sm font-medium text-[#526b55]">Welcome back</p>
          <h1 className="mt-2 text-3xl font-bold text-[#20231f]">
            Sign in to your account
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Enter your details to access your dashboard.
          </p>
        </div>

        <form onSubmit={handleLogin} className="mt-8 space-y-5">
          <Input
            label="Email address"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <Button type="submit" className="w-full">
            Sign in <ArrowRight size={17} />
          </Button>
        </form>

        <p className="mt-7 text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link to="/signup" className="font-semibold text-[#526b55]">
            Sign up
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
