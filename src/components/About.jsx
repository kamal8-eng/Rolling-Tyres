import React from 'react';
import { Link } from 'react-router-dom';

const AboutUs = () => {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">

        {/* Header Section */}
        <header className="text-center mb-16">
          <h1 className="text-5xl lg:text-6xl font-extrabold text-white mb-4 tracking-tighter">
            The <span className="text-amber-500">Rolling Tires</span> Difference
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Excellence in Motion. For over two decades, we've provided premium tire products and unmatched automotive service.
          </p>
        </header>

        {/* 1. Heritage and Foundation */}
        <section className="grid lg:grid-cols-2 gap-12 items-center mb-24 border-b border-gray-800 pb-16">
          <div>
            <h2 className="text-4xl font-bold text-amber-500 mb-6">Our Legacy of Trust</h2>
            <p className="text-lg text-gray-300 mb-4 leading-relaxed">
              Founded in 2003, Rolling Tires was built on a simple principle: **integrity and expertise**. In an industry often plagued by uncertainty, we committed ourselves to transparency, providing honest advice and premium products without compromise. This commitment has defined our growth and remains the cornerstone of our operations today.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              We believe true professionalism lies in providing solutions that maximize performance and safety, ensuring every customer drives away with complete confidence.
            </p>
          </div>
          <div className="overflow-hidden rounded-xl shadow-2xl">
            {/* Contextually relevant image placeholder */}
            
          </div>
        </section>

        {/* 2. Core Values & Commitment (3-Column Layout) */}
        <section className="mb-24">
          <h2 className="text-3xl font-bold text-white text-center mb-10">Our Core Commitments</h2>
          <div className="grid md:grid-cols-3 gap-8">
            
            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl border-t-4 border-amber-600 transition-transform duration-300 hover:scale-[1.02]">
              <span className="text-4xl text-amber-500 mb-4 block">🛠️</span>
              <h3 className="text-xl font-bold text-white mb-3">Uncompromising Quality</h3>
              <p className="text-gray-400">
                We stock only manufacturer-approved, rigorously tested tires. Our service is executed by certified, experienced technicians dedicated to precision work.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl border-t-4 border-amber-600 transition-transform duration-300 hover:scale-[1.02]">
              <span className="text-4xl text-amber-500 mb-4 block">🤝</span>
              <h3 className="text-xl font-bold text-white mb-3">Absolute Transparency</h3>
              <p className="text-gray-400">
                No hidden fees, no unnecessary upselling. We provide clear assessments, detailed quotes, and ensure you understand every aspect of your tire and service needs.
              </p>
            </div>

            <div className="bg-gray-800 p-8 rounded-xl shadow-2xl border-t-4 border-amber-600 transition-transform duration-300 hover:scale-[1.02]">
              <span className="text-4xl text-amber-500 mb-4 block">🛣️</span>
              <h3 className="text-xl font-bold text-white mb-3">Safety & Performance</h3>
              <p className="text-gray-400">
                Your safety is our priority. We match the right tire to your vehicle and driving style, guaranteeing optimal grip, efficiency, and longevity on the road.
              </p>
            </div>

          </div>
        </section>
        
        {/* 3. Call to Action/Team Insight */}
        <section className="bg-gray-800/80 p-12 rounded-2xl border border-amber-800 shadow-inner">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="md:w-3/4">
              <h2 className="text-3xl font-bold text-amber-500 mb-4">Meet the Experts Behind the Name</h2>
              <p className="text-lg text-gray-300 mb-6">
                Our team consists of master technicians and certified advisors who are passionate about automotive excellence. We don't just sell tires—we offer peace of mind. Visit our service center or book an appointment online to experience the difference.
              </p>
            </div>
            <div className="md:w-1/4 text-center">
              {/* Use Link component for internal navigation */}
              <Link 
                to="/book" 
                className="inline-block px-8 py-3 bg-amber-600 text-gray-900 font-bold rounded-full shadow-lg transition-all duration-300 hover:bg-amber-500 hover:shadow-xl transform hover:scale-105"
              >
                Book Service Now
              </Link>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default AboutUs;