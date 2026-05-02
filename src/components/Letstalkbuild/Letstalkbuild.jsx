import React from "react";

export default function Letstalkbuild() {
  return (
    <div className="min-h-screen flex">
      {/* LEFT SIDE */}
      <div className="w-1/2 bg-[#e9e4dd] p-16 flex flex-col justify-center">
        <p className="text-sm font-bold  tracking-widest text-[#3bbfd8] mb-4">
          START YOUR PROJECT
        </p>

        <h1 className="text-6xl font-extrabold leading-none">
          LET'S <br />
          TALK <br />
          <span className="text-[#3bbfd8]">BUILDS.</span>
        </h1>

        <p className="mt-6 text-gray-600 max-w-md">
          No sales pitch — just an honest conversation with a builder who’s seen
          it all. We respond within one business day.
        </p>

        <div className="mt-10 space-y-4">
          <InfoBox
            icon={<span className="text-[#00b4d8]">📞</span>}
            title="Free Discovery Call"
            desc="30 minutes with a senior builder. Straight answers, real advice."
          />
          <InfoBox
            icon={<span className="text-gray-400">📋</span>}
            title="Complimentary Feasibility Check"
            desc="We assess your site and budget before you commit to anything."
          />
          <InfoBox
            icon={<span className="text-yellow-500">🔒</span>}
            title="100% Confidential"
            desc="Your details stay with us. Always."
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="w-1/2 bg-[#0c141a] text-white p-16">
     

        {/* <form className="space-y-5">
          <div className="flex gap-4">
            <Input placeholder="First Name" />
            <Input placeholder="Last Name" />
          </div>

          <Input placeholder="Email Address" />
          <Input placeholder="Phone Number" />

          <Select placeholder="Select project type..." />
          <Select placeholder="Select range..." />

          <textarea
            placeholder="Tell us about your project..."
            className="w-full bg-transparent border border-gray-700 p-3 rounded focus:outline-none focus:border-teal-400"
            rows={4}
          />

          <button className="w-full bg-teal-500 text-black font-semibold py-3 rounded hover:bg-teal-400 transition">
            SEND ENQUIRY →
          </button>

          <p className="text-xs text-gray-400 text-center">
            Fully confidential. We respond within one business day.
          </p>
        </form> */}
        <form className="space-y-5 text-[#2e7089]">

  {/* First + Last Name */}
  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold uppercase tracking-[0.2em]">
       FIRST NAME
      </label>
      <Input placeholder="smith" />
    </div>

    <div className="flex flex-col gap-1">
      <label className="text-xs font-semibold uppercase tracking-[0.2em]">
     LAST NAME
      </label>
      <Input placeholder="john" />
    </div>

  </div>

  {/* Email */}
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold uppercase tracking-[0.2em]">
    EMAIL ADDRESS
    </label>
    <Input placeholder="john@gmail.com" />
  </div>

  {/* Phone */}
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold uppercase tracking-[0.2em]">
      PHONE NUMBER
    </label>
    <Input placeholder="+614XXX XXX" />
  </div>

  {/* Select Project Type */}
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold uppercase tracking-[0.2em]">
      PROJECT TYPE
    </label>
      <Input placeholder="Select PROJECT TYPE" />
    <Select />
  </div>

  {/* Select Range */}
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold uppercase tracking-[0.2em]">
      APPROXIMATE BUGDET
    </label>
    <Input placeholder="Select range" />
    <Select />
  </div>

  {/* Message */}
  <div className="flex flex-col gap-1">
    <label className="text-xs font-semibold uppercase tracking-[0.2em]">
      Project TYPE
    </label>
    <textarea
      placeholder="Tell us about your project..."
      className="w-full bg-transparent border border-gray-700 p-3 rounded focus:outline-none focus:border-teal-400 text-[#2e7089]"
      rows={4}
    />
  </div>

  {/* Button */}
  <button className="w-full bg-[#3bbfd8] text-black font-semibold py-3 rounded hover:bg-teal-400 transition">
    SEND ENQUIRY →
  </button>

  {/* Note */}
  <p className="text-xs text-center text-[#2e7089]">
    Fully confidential. We respond within one business day.
  </p>

</form>
      </div>
    </div>
  );
}

/* 🔹 Small Components */

function Input({ placeholder }) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className="w-full bg-transparent border border-gray-700 p-3 rounded focus:outline-none focus:border-teal-400"
    />
  );
}

function Select({ placeholder }) {
  return (
    <select className="w-full bg-transparent border border-gray-700 p-3 rounded text-gray-400 focus:outline-none focus:border-teal-400">
      <option>{placeholder}</option>
      <option>Residential</option>
      <option>Commercial</option>
      <option>Renovation</option>
    </select>
  );
}

// function InfoBox({ title, desc,icon }) {
//   return (
//     <div className="border-l-2 border-teal-400 pl-4 py-3 bg-white/60 rounded">
//       <h4 className="font-semibold text-gray-800">{title}</h4>
//       <p className="text-sm text-gray-600">{desc}</p>
//     </div>
//   );
// }
function InfoBox({ title, desc, icon }) {
  return (
    <div className="flex items-start gap-3 border-l-2 border-teal-400 pl-4 py-3 bg-white/60 rounded">
      
      {/* Icon */}
      <div className="mt-1 text-xl">
        {icon}
      </div>

      {/* Text */}
      <div>
        <h4 className="font-semibold text-gray-800">{title}</h4>
        <p className="text-sm text-gray-600">{desc}</p>
      </div>

    </div>
  );
}