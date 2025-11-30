import React from 'react';

const Home = () => {
  return (
    <div className="w-full bg-white">

      <div className="bg-slate-800 text-white text-sm py-2 px-4 text-center">
        Fast & Reliable Mobile Tyre Services | Open 24/7
      </div>

      <section className="py-16 px-4 bg-slate-50">
        <div className="max-w-5xl mx-auto text-center">
          <h1 className="text-3xl md:text-5xl font-bold mb-4 text-slate-900">
            Mobile Tyre Fitting & Emergency Tyre Repair
          </h1>
          <p className="text-slate-600 mb-6">
            We come to your location and get you back on the road quickly.
          </p>

          <div className="flex justify-center gap-4">
            <a
              href="/book"
              className="bg-blue-700 text-white px-6 py-3 rounded font-medium hover:bg-blue-800 transition"
            >
              Book Appointment
            </a>

            <a
              href="/contact"
              className="border border-slate-700 text-slate-700 px-6 py-3 rounded font-medium hover:bg-slate-700 hover:text-white transition"
            >
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-10 text-slate-900">
            Our Services
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="border border-slate-200 p-6 rounded-lg text-center">
              <h3 className="font-semibold mb-2 text-slate-900">Mobile Tyre Fitting</h3>
              <p className="text-slate-600 text-sm">
                We replace and fit tyres at your home or workplace.
              </p>
            </div>

            <div className="border border-slate-200 p-6 rounded-lg text-center">
              <h3 className="font-semibold mb-2 text-slate-900">Emergency Callout</h3>
              <p className="text-slate-600 text-sm">
                Flat tyre? We are available 24 hours a day.
              </p>
            </div>

            <div className="border border-slate-200 p-6 rounded-lg text-center">
              <h3 className="font-semibold mb-2 text-slate-900">Wheel Balancing</h3>
              <p className="text-slate-600 text-sm">
                Make your ride smooth and safe.
              </p>
            </div>
          </div>

          <div className="text-center mt-10">
            <a
              href="/services"
              className="text-blue-700 font-medium hover:underline"
            >
              View All Services →
            </a>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-10 text-slate-900">Why Choose AceTyre?</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold mb-2 text-slate-900">Fast Response</h3>
              <p className="text-slate-600 text-sm">
                We reach you as quickly as possible.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2 text-slate-900">Affordable Prices</h3>
              <p className="text-slate-600 text-sm">
                Fair pricing with no hidden costs.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-2 text-slate-900">Trusted Service</h3>
              <p className="text-slate-600 text-sm">
                Hundreds of happy customers.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4 text-slate-900">Contact Us</h2>
          <p className="text-slate-600 mb-6">
            Need help or want to ask a question? We're here for you.
          </p>

          <div className="space-y-2 text-slate-700">
            <p>📞 Phone: +234 913 010 3402</p>
            <p>📧 Email: support@acetyre.com</p>
            <p>📍 Location: Africa Tyre Village Unity Block A1/065, Unity Block A1/059 Trade Fair complex badagry express way Lagos</p>
          </div>

          <div className="mt-6">
            <a
              href="/contact"
              className="inline-block bg-blue-700 text-white px-8 py-3 rounded hover:bg-blue-800 transition"
            >
              Go to Contact Page
            </a>
          </div>
        </div>
      </section>

      <section className="py-16 text-center bg-slate-800 text-white">
        <h2 className="text-2xl font-bold mb-4">
          Need Tyre Help Today?
        </h2>
        <p className="mb-6 text-slate-300">
          Book online or call us now.
        </p>
        <a
          href="/book"
          className="bg-blue-700 px-8 py-3 rounded font-medium hover:bg-blue-800 transition"
        >
          Book Now
        </a>
      </section>
    </div>
  );
};

export default Home;