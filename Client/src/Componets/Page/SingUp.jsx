import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Button from "../Common/Button";
import Input from "../Common/Input";
import axios from "axios";

const Signup = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullname: "",
    email: "",
    password: "",
    confirmPassword: "",
    terms: false,
  });
  const [error, setError] = useState(""); 
  const [success, setSuccess] = useState(""); 

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]:e.target.name == "terms" ? !formData.terms : e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    let data = await axios.post("http://localhost:5000/registration", formData, {
      validateStatus: () => true, // ঠিক করা: 400 এলেও else এ আসবে
    });
    console.log(data.data);
    if (data.data.success) {
      setSuccess(data.data.message);
      setFormData({
      fullname: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
      })
    }else{
      setError(data.data.message);
    }
    
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8f6] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-[#e8ebe6] bg-white p-8 shadow-sm">
        <Link to="/" className="text-2xl font-bold text-[#526b55]">
          northstar<span className="text-[#20231f]">.</span>
        </Link>

        <div className="mt-10">
          <p className="text-sm font-medium text-[#526b55]">Get started</p>
          <h1 className="mt-2 text-3xl font-bold text-[#20231f]">
            Create your account
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Fill in your details to get started.
          </p>
        </div>

        {/* নতুন: noValidate */}
        <form onSubmit={handleSignup} noValidate className="mt-8 space-y-5">
          <Input
            label="Full name"
            placeholder="Your name"
            name="fullname"
            value={formData.fullname}
            onChange={handleChange}
          />

          <Input
            label="Email address"
            type="email"
            placeholder="you@example.com"
            value={formData.email}
            name="email"
            onChange={handleChange}
          />

          <Input
            label="Password"
            type="password"
            placeholder="Create a password"
            value={formData.password}
            name="password"
            onChange={handleChange}
          />

          <Input
            label="Confirm password"
            type="password"
            placeholder="Type password again"
            value={formData.confirmPassword}
            name="confirmPassword"
            onChange={handleChange}
          />

          <label className="flex items-center gap-2 text-sm text-gray-500">
            <input
              type="checkbox"
              name="terms"
              checked={formData.terms}
              onChange={handleChange}
            />
            I agree to the terms
          </label>

          {/* নতুন: error বার্তা */}
          {error && (
            <p className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-600">
              {error}
            </p>
          )}
          {success && (
            <p className="rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">{success}</p>
          )}

          <Button type="submit" className="w-full">
            Create account <ArrowRight size={17} />
          </Button>
        </form>

        <p className="mt-7 text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link to="/" className="font-semibold text-[#526b55]">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Signup;