import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiClock, FiTrendingUp, FiMapPin } from 'react-icons/fi';

const Support = () => {
  return (
    <>
      <Helmet>
        <title>Support | কাঁচাবাজার</title>
      </Helmet>

      <motion.section
        className="min-h-screen bg-gradient-to-br from-base-200 via-white to-base-100 py-16 px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="text-center mb-14">
            <h2 className="text-4xl font-bold text-primary mb-4">📞 Need Help? We're Here for You!</h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Our support team is ready to assist you with any questions about pricing updates, dashboard issues,
              or navigating the কাঁচাবাজার platform.
            </p>
          </div>

          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {/* Email */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-base-300">
              <div className="flex items-center gap-4 mb-4">
                <FiMail className="text-3xl text-primary" />
                <h3 className="text-xl font-semibold">Email Us</h3>
              </div>
              <p className="text-sm text-gray-700">support@kanchabazar.com</p>
              <p className="text-sm text-gray-500">Replies within 24 hours</p>
            </div>

            {/* Phone */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-base-300">
              <div className="flex items-center gap-4 mb-4">
                <FiPhone className="text-3xl text-primary" />
                <h3 className="text-xl font-semibold">Call Us</h3>
              </div>
              <p className="text-sm text-gray-700">+880 123-456-789</p>
              <p className="text-sm text-gray-500">10 AM – 5 PM (BST)</p>
            </div>

            {/* Hours */}
            <div className="bg-white p-6 rounded-2xl shadow-lg border border-base-300">
              <div className="flex items-center gap-4 mb-4">
                <FiClock className="text-3xl text-primary" />
                <h3 className="text-xl font-semibold">Support Hours</h3>
              </div>
              <p className="text-sm text-gray-700">Sunday – Thursday</p>
              <p className="text-sm text-gray-500">We’re closed on Govt. Holidays</p>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-center text-accent mb-6">❓ Frequently Asked Questions</h3>
            <div className="space-y-4 max-w-4xl mx-auto">
              <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="checkbox" />
                <div className="collapse-title text-md font-medium">
                  Why can't I see today's product data?
                </div>
                <div className="collapse-content text-sm">
                  <p>Only approved data appears on the public product list. Please check back later or try filtering by a different date.</p>
                </div>
              </div>

              <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="checkbox" />
                <div className="collapse-title text-md font-medium">
                  My payment failed, what should I do?
                </div>
                <div className="collapse-content text-sm">
                  <p>Try again with a different card or contact support with the failed transaction ID.</p>
                </div>
              </div>

              <div className="collapse collapse-arrow bg-base-100 border border-base-300">
                <input type="checkbox" />
                <div className="collapse-title text-md font-medium">
                  How do I know my product update got approved?
                </div>
                <div className="collapse-content text-sm">
                  <p>You'll see status as “approved” in your Vendor Dashboard. If rejected, feedback will be shown.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 bg-white mt-20 p-8 rounded-2xl shadow-lg">
            {/* Contact Details */}
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-gray-800 mb-4">📬 Contact Support</h2>
              <div className="flex items-center gap-4 text-gray-700">
                <FiMapPin className="text-xl text-primary" />
                <span>123 Market Street, Dhaka, Bangladesh</span>
              </div>
              <div className="flex items-center gap-4 text-gray-700">
                <FiPhone className="text-xl text-primary" />
                <span>+880 1234 567 890</span>
              </div>
              <div className="flex items-center gap-4 text-gray-700">
                <FiMail className="text-xl text-primary" />
                <span>support@bazardekho.com</span>
              </div>
            </div>

            {/* Contact Form */}
            <form className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-800 mb-4">Send a Message</h2>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <input
                type="email"
                placeholder="Your Email"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <textarea
                placeholder="Your Message"
                rows="4"
                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
              ></textarea>
              <button
                type="submit"
                className="bg-primary hover:bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold transition"
              >
                🚀 Send
              </button>
            </form>
          </div>

          {/* Live Market Status */}
          <div className="mt-24 bg-gradient-to-r from-accent to-primary text-white p-10 rounded-2xl shadow-lg">
            <div className="flex items-center gap-4 mb-4">
              <FiTrendingUp className="text-3xl" />
              <h3 className="text-2xl font-bold">📈 Live Market Status</h3>
            </div>
            <p className="text-lg mb-2">
              ✅ Tomato prices increased 5% in the last 3 days.
            </p>
            <p className="text-lg mb-2">
              ⬇️ Onion price dropped by ৳2/kg today.
            </p>
            <p className="text-lg">
              🌾 New vendor entries from Karwan Bazar and Mirpur are pending approval.
            </p>
          </div>

          {/* Footer Message */}
          <div className="mt-16 text-center">
            <div className="bg-gradient-to-r from-info via-primary to-accent p-6 rounded-xl text-white text-lg font-medium shadow-xl">
              Still need help? Reach out directly — we’re here to support your journey with কাঁচাবাজার.
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default Support;
