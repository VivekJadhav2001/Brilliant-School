import React, { useState } from "react";
import { IoChevronDown } from "react-icons/io5";

function EnquiryForm() {
  const [details, setDetails] = useState({
    studentName: "",
    parentName: "",
    curriculum: "",
    grade: "",
    phoneNumber: "",
    email: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setDetails((prev) => ({
      ...prev,
      [name]: value,
    }));
  }


  
  return (
    <div className="flex items-center justify-center min-h-screen bg-sky-50 p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-sm p-8 border border-gray-100">
        {/* Header */}
        <h2 className="text-3xl font-bold text-center mb-8">
          Enquiry Form <span className="text-sky-400">2026-27</span>
        </h2>

        <form className="space-y-4">
          {/* Student Name */}
          <input
            type="text"
            name="studentName"
            onChange={handleChange}
            value={details.studentName}
            placeholder="Student Name"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all placeholder-gray-400"
          />

          {/* Parent Name */}
          <input
            type="text"
            name="parentName"
            onChange={handleChange}
            value={details.parentName}
            placeholder="Parent / Guardian Name"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all placeholder-gray-400"
          />

          {/* Curriculum Dropdown */}
          <div className="relative">
            <select
              className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-sky-200 text-gray-400"
              name="curriculum"
              value={details.curriculum}
              onChange={handleChange}
            >
              <option value="" disabled selected>
                Curriculum
              </option>
              <option value="cbse">CBSE</option>
              <option value="icse">ICSE</option>
              <option value="ib">IB</option>
            </select>
            <IoChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 pointer-events-none" />
          </div>

          {/* Grade Dropdown */}
          <div className="relative">
            <select className="w-full px-4 py-3 rounded-lg border border-gray-300 bg-white appearance-none focus:outline-none focus:ring-2 focus:ring-sky-200 text-gray-400"
            name="grade"
              value={details.grade}
              onChange={handleChange}
            >
              <option value="" disabled selected>
                Grade
              </option>
              <option value="1">Grade 1</option>
              <option value="2">Grade 2</option>
              {/* Add more grades as needed */}
            </select>
            <IoChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5 pointer-events-none" />
          </div>

          {/* Mobile Number with Country Flag */}
          <div className="relative flex">
            <div className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center space-x-1 border-r pr-2 border-gray-300">
              <img
                src="https://flagcdn.com/w20/in.png"
                alt="India Flag"
                className="w-5 h-3 object-cover"
              />
              <IoChevronDown className="w-3 h-3 text-gray-500" />
            </div>
            <input
              type="tel"
              name="phoneNumber"
              value={details.phoneNumber}
              onChange={handleChange}
              placeholder="Mobile Number"
              className="w-full pl-16 pr-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all placeholder-gray-400"
            />
          </div>

          {/* Email Id */}
          <input
            type="email"
            name="email"
            value={details.email}
            onChange={handleChange}
            placeholder="Email Id"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-sky-200 transition-all placeholder-gray-400"
          />

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-[#FFC107] hover:bg-[#FFB300] text-black font-bold py-3 rounded-lg mt-4 transition-colors shadow-md active:scale-[0.98]"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default EnquiryForm;
