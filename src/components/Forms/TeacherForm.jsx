import React, { useState } from 'react';
import { IoCloudUploadOutline, IoBriefcaseOutline } from "react-icons/io5";

function TeacherForm() {
  const [details, setDetails] = useState({
    fullName: "",
    contact: "",
    address: "",
    subjectExpertise: "",
    experienceYears: "",
    schoolName: "",
    resume: null,
    aadharNumber: ""
  });

  function handleChange(e) {
    const { name, value, type, files } = e.target;
    setDetails((prev) => ({
      ...prev,
      [name]: type === 'file' ? files[0] : value,
    }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Teacher Application:", details);
  };

  return (
    <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-6 border border-gray-200">
      
      {/* Header */}
      <div className="text-center mb-5">
        <h2 className="text-xl font-bold text-gray-800 flex items-center justify-center gap-2">
          <IoBriefcaseOutline className="text-emerald-600" />
          Careers 2026-27
        </h2>
        <p className="text-[11px] text-gray-400 uppercase tracking-wider font-semibold">Faculty Enrollment</p>
      </div>

      <form className="space-y-3" onSubmit={handleSubmit}>
        
        {/* Basic Info */}
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          onChange={handleChange}
          required
          className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-emerald-400 outline-none"
        />

        <div className="grid grid-cols-2 gap-2">
          <input
            type="tel"
            name="contact"
            placeholder="Contact Number"
            onChange={handleChange}
            required
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-emerald-400 outline-none"
          />
          <input
            type="text"
            name="subjectExpertise"
            placeholder="Subject Expertise"
            onChange={handleChange}
            required
            className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-emerald-400 outline-none"
          />
        </div>

        {/* Experience Section */}
        <div className="grid grid-cols-3 gap-2">
          <input
            type="number"
            name="experienceYears"
            placeholder="Years"
            onChange={handleChange}
            className="col-span-1 px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-emerald-400 outline-none"
          />
          <input
            type="text"
            name="schoolName"
            placeholder="Previous School Name"
            onChange={handleChange}
            className="col-span-2 px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-emerald-400 outline-none"
          />
        </div>

        {/* Resume Upload */}
        <div className="relative border border-dashed border-gray-300 rounded-md py-3 px-3 bg-slate-50 hover:bg-slate-100 transition-colors">
          <input
            type="file"
            name="resume"
            onChange={handleChange}
            accept=".pdf,.doc,.docx"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <div className="flex flex-col items-center justify-center text-gray-500">
            <IoCloudUploadOutline className="text-lg mb-1" />
            <span className="text-[10px] font-medium uppercase">
              {details.resume ? details.resume.name : "Upload Resume (PDF/DOC)"}
            </span>
          </div>
        </div>

        <textarea
          name="address"
          placeholder="Current Address"
          rows="2"
          onChange={handleChange}
          className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-emerald-400 outline-none resize-none"
        ></textarea>

        <input
          type="text"
          name="aadharNumber"
          placeholder="Aadhar Number (Optional)"
          onChange={handleChange}
          className="w-full px-3 py-2 text-sm rounded-md border border-gray-300 focus:ring-1 focus:ring-emerald-400 outline-none"
        />

        <button
          type="submit"
          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 rounded-md text-sm mt-2 shadow-lg transition-all active:scale-[0.97]"
        >
          Submit Application
        </button>
      </form>
    </div>
  );
}

export default TeacherForm;