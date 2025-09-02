import React from "react";
import profilePic from "../assets/Ellipse 114@2x.png"
import camIcon from "../assets/Group 1585.png"


function Profile() {
  return (
    <div className="min-h-screen bg-[#F7F8F9]">
      {/* Header */}
      <div className="bg-white px-6 py-4 shadow-xs">
        <h1 className="text-lg font-medium text-[#1D2226]">Account Settings</h1>
      </div>

      {/* Profile Section */}
      <div className="p-6 ">
        <div className="flex items-start gap-6">
          {/* Profile Image with Camera Icon */}
          <div className="relative">
            <img
              src={profilePic}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border-2 border-white shadow"
            />
            <div className="absolute bottom-1 right-1 cursor-pointer">
                <img
                    src={camIcon}
                    alt="Edit"
                    className="h-5 w-5"
                />
            </div>


          </div>

          {/* Name and Email */}
          <div className="pt-1">
            <h2 className="text-xl font-semibold text-[#1D2226]">Marry Doe</h2>
            <p className="text-sm text-gray-600">Marry@gmail.com</p>
          </div>
        </div>

        {/* Extra Info */}
        <div className="mt-6">
          <p className="text-gray-700 text-[14px] leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
            dignissim, risus sed ullamcorper cursus, mauris nisl vulputate
            ligula, sit amet dapibus lorem justo vitae elit. Donec fringilla
            tortor euismod, gravida nulla eget, blandit nunc.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Profile;
