import { useState } from 'react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    serviceType: 'general',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const openWhatsApp = (phoneNumber = '', prefillMessage = '') => {
    const message = prefillMessage || 'Hello Rolling Tyres, I need information about your tyre services.';
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const openWhatsAppWithFormData = () => {
    const message = `Hello Rolling Tyres,\n\nName: ${formData.name}\nPhone: ${formData.phone}\nService Needed: ${formData.serviceType}\nMessage: ${formData.message}`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/2349130103402?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  const contactInfo = [
    {
      id: 1,
      icon: '📞',
      title: 'Phone & WhatsApp',
      details: [
        'General: +234 913 010 3402',
        'Emergency: +234 913 010 3402',
        'WhatsApp: +234 913 010 3402'
      ],
      bgColor: 'bg-blue-50',
      whatsappNumber: '2349130103402',
      whatsappMessage: 'Hello Rolling Tyres, I need general information about your services.'
    },
    {
      id: 2,
      icon: '🕒',
      title: 'Opening Hours',
      details: [
        'Monday - Friday: 7:00 AM - 8:00 PM',
        'Saturday: 8:00 AM - 6:00 PM',
        'Sunday: 9:00 AM - 4:00 PM',
        'Emergency Services: 24/7'
      ],
      bgColor: 'bg-green-50'
    },
    {
      id: 3,
      icon: '💬',
      title: 'Quick Contact',
      details: [
        'WhatsApp Business: Available',
        'Online Booking: 24/7',
        'Instant Responses',
        'Photo Sharing Available'
      ],
      bgColor: 'bg-purple-50',
      whatsappNumber: '2349130103402',
      whatsappMessage: 'Hello Rolling Tyres, I want to make a booking or enquiry.'
    }
  ];

  const quickContactButtons = [
    {
      id: 1,
      icon: '💬',
      title: 'Quick Question',
      description: 'Ask about tyre prices or availability',
      whatsappNumber: '2349130103402',
      message: 'Hello! I have a quick question about tyre prices and availability.'
    },
    {
      id: 2,
      icon: '🛞',
      title: 'Tyre Booking',
      description: 'Book tyre fitting service',
      whatsappNumber: '2349130103402',
      message: 'Hello! I would like to book a tyre fitting service.'
    },
    {
      id: 3,
      icon: '🚨',
      title: 'Emergency Help',
      description: '24/7 emergency assistance',
      whatsappNumber: '2349130103402',
      message: 'EMERGENCY: I need immediate tyre assistance!'
    },
    {
      id: 4,
      icon: '📋',
      title: 'Get Quote',
      description: 'Request price quotation',
      whatsappNumber: '2349130103402',
      message: 'Hello! Can I get a quote for the following tyres/services?'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-r from-gray-900 to-red-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Contact Rolling Tyres Limited
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8">
            Get in Touch for Professional Tyre Services & Support
          </p>
          
          <button
            onClick={() => openWhatsApp('2349130103402', 'Hello Rolling Tyres! I need assistance with tyres.')}
            className="bg-green-500 hover:bg-green-600 text-white font-bold py-4 px-8 rounded-lg text-lg transition duration-300 flex items-center justify-center mx-auto"
          >
            <span className="text-2xl mr-3">💬</span>
            Chat with us on WhatsApp
          </button>
        </div>
      </section>

      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-8">
            Quick Contact via WhatsApp
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {quickContactButtons.map((button) => (
              <button
                key={button.id}
                onClick={() => openWhatsApp(button.whatsappNumber, button.message)}
                className="bg-green-50 hover:bg-green-100 border-2 border-green-200 rounded-lg p-6 text-center transition duration-300 hover:shadow-lg"
              >
                <div className="text-4xl mb-3">{button.icon}</div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">
                  {button.title}
                </h3>
                <p className="text-gray-600 text-sm">{button.description}</p>
                <div className="mt-3 text-green-600 font-semibold">
                  Click to Chat →
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Get in Touch
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {contactInfo.map((info) => (
              <div
                key={info.id}
                className={`${info.bgColor} rounded-lg p-6 text-center hover:shadow-lg transition duration-300`}
              >
                <div className="text-4xl mb-4">{info.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {info.title}
                </h3>
                <ul className="space-y-2 mb-4">
                  {info.details.map((detail, index) => (
                    <li key={index} className="text-gray-700">
                      {detail}
                    </li>
                  ))}
                </ul>
                {info.whatsappNumber && (
                  <button
                    onClick={() => openWhatsApp(info.whatsappNumber, info.whatsappMessage)}
                    className="bg-green-500 hover:bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-semibold transition duration-300 mt-2"
                  >
                    💬 WhatsApp Us
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Send us a Detailed Message
              </h2>
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                      placeholder="Your phone number"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Service Type
                  </label>
                  <select
                    name="serviceType"
                    value={formData.serviceType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  >
                    <option value="general">General Enquiry</option>
                    <option value="tyre-fitting">Tyre Fitting</option>
                    <option value="emergency">Emergency Service</option>
                    <option value="booking">Booking Enquiry</option>
                    <option value="complaint">Complaint</option>
                    <option value="feedback">Feedback</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows="6"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                    placeholder="Please describe your enquiry in detail..."
                  ></textarea>
                </div>

                <button
                  onClick={openWhatsAppWithFormData}
                  disabled={!formData.name || !formData.phone || !formData.message}
                  className="w-full bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white font-bold py-4 px-6 rounded-lg transition duration-300 flex items-center justify-center"
                >
                  <span className="text-xl mr-2">💬</span>
                  Send via WhatsApp
                </button>
              </div>
            </div>

            <div className="space-y-8">
              <div className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  📍 Our Location
                </h3>
                <div className="space-y-3 text-gray-700">
                  <p className="flex items-center">
                    <span className="mr-3">🏢</span>
                    123 Tyre Street, City Centre, CT1 2AB
                  </p>
                  <p className="flex items-center">
                    <span className="mr-3">📞</span>
                      +234 913 010 3402                  </p>
                  <p className="flex items-center">
                    <span className="mr-3">🕒</span>
                    Mon-Fri: 7AM-8PM, Sat: 8AM-6PM, Sun: 9AM-4PM
                  </p>
                  <button
                    onClick={() => openWhatsApp('2349130103402', 'Hello Rolling Tyres! I need assistance at your main location.')}
                    className="bg-green-500 hover:bg-green-600 text-white py-3 px-6 rounded-lg font-semibold transition duration-300 mt-4 flex items-center justify-center w-full"
                  >
                    <span className="text-xl mr-2">💬</span>
                    WhatsApp Our Main Office
                  </button>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                <h3 className="text-xl font-semibold text-gray-900 mb-4 flex items-center">
                  <span className="mr-3 text-2xl">💬</span>
                  Why Use WhatsApp?
                </h3>
                <ul className="space-y-3 text-gray-700">
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Instant responses during business hours
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Send photos of your tyres for quick advice
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Get quick quotes and availability
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Easy booking confirmation
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-500 mr-3">✓</span>
                    Share your location for mobile services
                  </li>
                </ul>
                <button
                  onClick={() => openWhatsApp('2349130103402', 'Hello Rolling Tyres! I would like to use your WhatsApp service.')}
                  className="w-full bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-lg transition duration-300 mt-4 flex items-center justify-center"
                >
                  <span className="text-xl mr-2">💬</span>
                  Start WhatsApp Chat
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;