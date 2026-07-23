import React from "react";

const Hero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-r from-blue-50 via-white to-blue-100 flex items-center">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}

        <div>
          <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-semibold">
            🚀 Modern React Website
          </span>

          <h1 className="text-5xl font-bold mt-6 leading-tight">
            Build Amazing
            <span className="text-blue-600"> Web Experiences</span>
          </h1>

          <p className="text-gray-600 mt-6 text-lg">
            Create beautiful, responsive and modern websites using React
            and Tailwind CSS with clean reusable components.
          </p>

          <div className="mt-8 flex gap-4">

            <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 duration-300">
              Explore
            </button>

            <button className="border border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-600 hover:text-white duration-300">
              Learn More
            </button>

          </div>
        </div>

        {/* Right Side */}

        <div className="flex justify-center">

          <div className="w-80 h-80 bg-gradient-to-tr from-blue-600 to-cyan-400 rounded-[40px] rotate-6 shadow-2xl flex items-center justify-center">

            <div className="bg-white w-72 h-72 rounded-[35px] -rotate-6 flex items-center justify-center">

              <h1 className="text-7xl">💻</h1>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Hero;