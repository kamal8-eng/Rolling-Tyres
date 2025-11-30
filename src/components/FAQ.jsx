import React, { useState } from 'react'; 
import { Link } from 'react-router-dom';

const FAQ_DATA = [
  {
    category: "Appointments & Service",
    questions: [
      { 
        q: "How can I book a service appointment?", 
        a: "You can book directly on our **'Book Appointment'** page, call us at 0800-TYRES-NOW, or visit our service center during operating hours. We recommend booking online for the fastest service." 
      },
      { 
        q: "What documentation do I need for my appointment?", 
        a: "Please bring your vehicle registration and any relevant warranty information. If you purchased tires online, bring your order confirmation." 
      },
      { 
        q: "How long does a typical tire installation take?", 
        a: "Standard installation and balancing usually take **45 to 90 minutes**, depending on the vehicle type and current workload. We will provide a precise estimate upon arrival." 
      },
    ],
  },
  {
    category: "Products & Warranty",
    questions: [
      { 
        q: "What types of tires do you carry?", 
        a: "We carry a comprehensive selection of tires, including All-Season, Performance, Winter, and Light Truck/SUV tires from all major premium brands. We prioritize quality and safety in our inventory." 
      },
      { 
        q: "Do the tires come with a warranty?", 
        a: "Yes. All new tires come with the manufacturer's limited warranty, which covers defects in materials and workmanship. We also offer optional road hazard protection plans for added peace of mind." 
      },
      { 
        q: "How do I know the correct tire size for my vehicle?", 
        a: "The correct tire size is listed on the **sidewall of your current tire** and on the **tire placard** (a sticker) located inside the driver's side door jamb." 
      },
    ],
  },
  {
    category: "Payment & Pricing",
    questions: [
      { 
        q: "What payment methods do you accept?", 
        a: "We accept all major credit cards (Visa, Mastercard, Amex), debit cards, and secure mobile payments. Financing options may also be available upon request." 
      },
      { 
        q: "Are your prices all-inclusive?", 
        a: "Our quotes typically include the tire cost, standard mounting, and balancing. We strive for **absolute transparency**, so taxes and disposal fees (where applicable) are itemized clearly on every quote." 
      },
    ],
  },
];

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAnswer = (index) => {
    setOpenIndex(prevIndex => prevIndex === index ? null : index);
  };

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">

        <header className="text-center mb-16">
          <h1 className="text-5xl lg:text-6xl font-extrabold text-white mb-4 tracking-tighter">
            <span className="text-amber-500">F</span>requently Asked Questions
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Find quick answers to common questions about our services, products, and guarantees.
          </p>
        </header>
        
        <div className="space-y-12">
          {FAQ_DATA.map((section, sectionIndex) => (
            <section key={section.category}>
              <h2 className="text-2xl font-bold text-amber-500 mb-6 border-b border-gray-700 pb-2">
                {section.category}
              </h2>
              <div className="space-y-4">
                {section.questions.map((item, index) => {
                  // Unique index for the combined list
                  const absoluteIndex = sectionIndex * 100 + index; 
                  const isOpen = openIndex === absoluteIndex;

                  return (
                    <div 
                      key={index} 
                      className="bg-gray-800 rounded-xl shadow-lg border border-gray-700 overflow-hidden"
                    >
                      <button
                        className="w-full text-left p-6 flex justify-between items-center transition-colors duration-200 hover:bg-gray-700"
                        onClick={() => toggleAnswer(absoluteIndex)}
                        aria-expanded={isOpen}
                      >
                        <span className="text-lg font-semibold text-white">
                          {item.q}
                        </span>
                        <span className="text-2xl text-amber-500 transform transition-transform duration-300">
                          {isOpen ? '−' : '+'}
                        </span>
                      </button>

                      <div
                        className={`transition-all duration-300 ease-in-out ${
                          isOpen 
                            ? 'max-h-96 opacity-100 p-6 pt-0' 
                            : 'max-h-0 opacity-0 p-0'
                        }`}
                      >
                        <p className="text-gray-300 border-t border-gray-700 pt-4">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>

        <div className="text-center mt-20">
          <h3 className="text-3xl font-bold text-white mb-4">Can't find your answer?</h3>
          <p className="text-xl text-gray-400 mb-8">
            Our expert team is ready to help you directly.
          </p>
          <Link 
            to="/contact" 
            className="inline-block px-10 py-4 bg-amber-600 text-gray-900 font-bold rounded-full shadow-lg transition-all duration-300 hover:bg-amber-500 hover:shadow-xl transform hover:scale-105"
          >
            Contact Our Support Team
          </Link>
        </div>
      </div>
    </div>
  );
};

export default FAQ;