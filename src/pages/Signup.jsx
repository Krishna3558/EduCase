import React from "react";
import { Link } from "react-router-dom";

function Signup() {
  return (
    <div className="h-screen bg-[#F7F8F9] flex items-center justify-center p-6">
      <div className="w-full max-w-md flex flex-col h-full">
        {/* Heading */}
        <h1 className="text-[28px] font-medium font-[Rubik] text-[#1D2226] mb-6">
          Create your <br /> PopX account
        </h1>

        {/* Form */}
        <form className="flex flex-col justify-between h-full">
          <div className="space-y-5 text-[13px]">
            {/* Full Name */}
            <fieldset className="border border-[#CBCBCB] rounded-md px-3">
              <legend className="text-sm px-1 font-[Rubik] text-[#6C25FF]">
                Full Name <span className="text-red-500">*</span>
              </legend>
              <input
                type="text"
                placeholder="Enter your full name"
                className="w-full outline-none py-1 font-[Rubik]"
                
              />
            </fieldset>

            {/* Mobile */}
            <fieldset className="border border-[#CBCBCB] rounded-md px-3">
              <legend className="text-sm text-[#6C25FF] px-1 font-[Rubik]">
                Phone number <span className="text-red-500">*</span>
              </legend>
              <input
                type="tel"
                placeholder="Enter your mobile number"
                className="w-full outline-none py-1 font-[Rubik]"
                
              />
            </fieldset>

            {/* Email */}
            <fieldset className="border border-[#CBCBCB] rounded-md px-3">
              <legend className="text-sm text-[#6C25FF] px-1 font-[Rubik]">
                Email address <span className="text-red-500">*</span>
              </legend>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full outline-none py-1 font-[Rubik]"
                
              />
            </fieldset>

            {/* Password */}
            <fieldset className="border border-[#CBCBCB] rounded-md px-3">
              <legend className="text-sm text-[#6C25FF] px-1 font-[Rubik]">
                Password <span className="text-red-500">*</span>
              </legend>
              <input
                type="password"
                placeholder="Enter your password"
                className="w-full outline-none py-1 font-[Rubik]"
                
              />
            </fieldset>

            {/* Company (no star) */}
            <fieldset className="border border-[#CBCBCB] rounded-md px-3">
              <legend className="text-sm text-[#6C25FF] px-1 font-[Rubik]">
                Company name
              </legend>
              <input
                type="text"
                placeholder="Enter your company name"
                className="w-full outline-none py-1 font-[Rubik]"
              />
            </fieldset>

            {/* Are you an agency */}
            <div>
              <p className="text-sm text-[#6C25FF] font-[Rubik] mb-2">
                Are you an Agency? <span className="text-red-500">*</span>
              </p>
              <div className="flex gap-6">
                <label className="flex items-center gap-2">
                  <input type="radio" name="agency" value="yes"  />
                  Yes
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="agency" value="no" />
                  No
                </label>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <Link to='/profile'><button
            type="submit"
            className="w-full cursor-pointer h-[46px] bg-[#6C25FF] text-white rounded-md font-medium mt-6 mb-4"
          >
            Create Account
          </button></Link>
        </form>
      </div>
    </div>
  );
}

export default Signup;
