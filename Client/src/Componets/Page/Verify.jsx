
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../Common/Button";
import Input from "../Common/Input";

const Verify = () => {
  const navigate = useNavigate();
  const [code, setCode] = useState("");

  const handleVerify = (e) => {
    e.preventDefault();

    if (code.length !== 6) {
      alert("Please enter a 6-digit verification code.");
      return;
    }

    navigate("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f8f6] px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border border-[#e8ebe6] bg-white p-8 shadow-sm">
        <Link to="/" className="text-2xl font-bold text-[#526b55]">
          northstar<span className="text-[#20231f]">.</span>
        </Link>

        <div className="mt-10">
          <p className="text-sm font-medium text-[#526b55]">Email verification</p>
          <h1 className="mt-2 text-3xl font-bold text-[#20231f]">
            Verify your email
          </h1>
          <p className="mt-3 text-sm text-gray-500">
            Enter the 6-digit verification code to continue.
          </p>
        </div>

        <form onSubmit={handleVerify} className="mt-8 space-y-5">
          <Input
            label="Verification code"
            placeholder="Enter 6-digit code"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
          />

          <Button type="submit" className="w-full">
            Verify account
          </Button>
        </form>

        <p className="mt-7 text-center text-sm text-gray-500">
          Back to <Link to="/" className="font-semibold text-[#526b55]">Login</Link>
        </p>
      </div>
    </div>
  );
};

export default Verify;
