import React, { useState } from 'react';
import { IoCloudUploadOutline } from "react-icons/io5";

function AdmissionForm() {
  const [details, setDetails] = useState({
    studentFullName: "",
    studentAge: "",
    dob: "",
    birthCertificate: null,
    fatherName: "",
    motherName: "",
    contactPhone: "",
    address: "",
    salary: "",
    aadharNumber: ""
  });

  const [error, setError] = useState("");

  function handleChange(e) {
    const { name, value, type, files } = e.target;
    
    // Age Validation Logic
    if (name === "studentAge") {
      if (value !== "" && parseInt(value) < 3) {
        setError("Student must be at least 3 years old to enroll.");
      } else {
        setError("");
      }
    }

    setDetails((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value,
    }));
  }

  const isInvalid = !details.studentAge || parseInt(details.studentAge) < 3;

  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6 border border-gray-200">
      
      <div className="text-center mb-5">
        <h2 className="text-xl font-bold text-gray-800">
          Admission Form <span className="text-blue-500 text-sm block">2026-2027</span>
        </h2>
      </div>

      <form className="space-y-3" onSubmit={(e) => e.preventDefault()}>
        {/* Student Name */}
        <input
          type="text"
          name="studentFullName"
          placeholder="Student Full Name"
          onChange={handleChange}
          className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-blue-400 outline-none"
        />

        {/* Age and DOB */}
        <div className="grid grid-cols-2 gap-2">
          <div className="flex flex-col">
            <input
              type="number"
              name="studentAge"
              placeholder="Age"
              onChange={handleChange}
              className={`w-full px-3 py-2 text-sm rounded-md border outline-none transition-colors ${
                error ? "border-red-500 focus:ring-red-400" : "border-gray-300 focus:ring-blue-400"
              }`}
            />
          </div>
          <input
            type="date"
            name="dob"
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-blue-400 outline-none text-gray-500"
          />
        </div>

        {/* Error Message for Age */}
        {error && <p className="text-[10px] text-red-500 font-medium">{error}</p>}

        {/* File Upload */}
        <div className="relative border border-dashed border-gray-300 rounded-md py-2 px-3 bg-gray-50">
          <input
            type="file"
            name="birthCertificate"
            onChange={handleChange}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex items-center justify-center space-x-2 text-xs text-gray-500">
            <IoCloudUploadOutline />
            <span className="truncate">
              {details.birthCertificate ? details.birthCertificate.name : "Birth Certificate"}
            </span>
          </div>
        </div>

        {/* Parent Details */}
        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            name="fatherName"
            placeholder="Father's Name"
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-blue-400 outline-none"
          />
          <input
            type="text"
            name="motherName"
            placeholder="Mother's Name"
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-blue-400 outline-none"
          />
        </div>

        {/* Contact and Salary */}
        <div className="grid grid-cols-2 gap-2">
          <input
            type="tel"
            name="contactPhone"
            placeholder="Phone"
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-blue-400 outline-none"
          />
          <input
            type="text"
            name="salary"
            placeholder="Salary"
            onChange={handleChange}
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-blue-400 outline-none"
          />
        </div>

        <textarea
          name="address"
          placeholder="Address"
          rows="2"
          onChange={handleChange}
          className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-blue-400 outline-none resize-none"
        ></textarea>

        <input
          type="text"
          name="aadharNumber"
          placeholder="Aadhar Number (Optional)"
          onChange={handleChange}
          className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-blue-400 outline-none"
        />

        <button
          type="submit"
          disabled={isInvalid}
          className={`w-full font-semibold py-2 rounded-md text-sm mt-2 shadow transition-all active:scale-95 ${
            isInvalid 
            ? "bg-gray-300 cursor-not-allowed text-gray-500" 
            : "bg-blue-600 hover:bg-blue-700 text-white"
          }`}
        >
          Submit Application
        </button>
      </form>
    </div>
  );
}

export default AdmissionForm;