import React from "react";
import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="w-full h-screen bg-[#F7F8F9] flex items-start justify-center">
      <div className="w-[390px] p-6">
        {/* Heading */}
        <h1 className="text-[28px] font-medium font-[Rubik] text-[#1D2226] mb-3 leading-tight">
          Signin to your <br /> PopX account
        </h1>

        {/* Subheading */}
        <p className="text-sm text-gray-500 mb-6">
          Lorem ipsum dolor sit amet, 
          <br/>
          consectetur adipiscing elit
        </p>

        {/* Email field */}
        <form className="space-y-4">
            {/* Email field */}
            <div className="relative">
                <label className="absolute -top-2 left-3 bg-[#F7F8F9] text-[13px] px-1 text-[#6C25FF]">
                Email Address
                </label>
                <input
                type="email"
                placeholder="Enter email address"
                className="w-full border border-gray-300 text-[13px] rounded-lg px-3 pt-3 pb-2"
                />
            </div>

            {/* Password field */}
            <div className="relative">
                <label className="absolute -top-2 left-3 bg-[#F7F8F9] text-[13px] px-1 text-[#6C25FF]">
                Password
                </label>
                <input
                type="password"
                placeholder="Enter password"
                className="w-full border border-gray-300 text-[13px] rounded-lg px-3 pt-3 pb-2"
                />
            </div>

            {/* Login button */}
            <Link to='/profile'><button
                type="submit"
                className="w-full cursor-pointer bg-[#CBCBCB] text-white py-3 rounded-lg transition"
            >
                Login
            </button></Link>
        </form>
      </div>
    </div>
  );
}

export default Login;
