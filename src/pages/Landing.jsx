import React from 'react'
import { Link } from "react-router-dom";

function Landing() {
  return (
    <div className="flex flex-col justify-end h-full bg-[#F7F8F9] px-5 py-10 font-[Rubik]">
      
      {/* Heading + Subheading */}
      <div className="mb-8">
        <h1 className="text-[28px] leading-[34px] font-medium text-[#1D2226]">
          Welcome to PopX
        </h1>
        <p className="mt-3 text-[18px] leading-[26px] text-[#1D2226] opacity-60">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-col gap-4">
        <Link
          to="/signup"
          className="w-full cursor-pointer h-[46px] flex items-center justify-center bg-[#6C25FF] text-white rounded-md font-medium"
        >
          Create Account
        </Link>
        <Link
          to="/login"
          className="w-full cursor-pointer h-[46px] flex items-center justify-center bg-[#6C25FF4B] text-[#1D2226] rounded-md font-medium"
        >
          Already Registered? Login
        </Link>
      </div>
    </div>
  )
}

export default Landing
