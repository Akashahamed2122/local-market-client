import { motion } from "framer-motion";
import { Helmet } from "react-helmet";

const AboutUs = () => {
  const teamMembers = [
    {
      name: "Rashed Mia",
      role: "Frontend Developer",
      img: "https://i.ibb.co/kK4D7Pb/member1.jpg",
    },
    {
      name: "Tamanna Akter",
      role: "Backend Developer",
      img: "https://i.ibb.co/3zdx9Tv/member2.jpg",
    },
    {
      name: "Saiful Islam",
      role: "UI/UX Designer",
      img: "https://i.ibb.co/Njtpw4x/member3.jpg",
    },
  ];

  return (
    <motion.div
      className="px-6 py-10 max-w-6xl mx-auto"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <Helmet>
        <title>About Us - Kancha Bazar</title>
      </Helmet>

      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-extrabold text-green-700">About Us</h1>
        <p className="text-gray-600 mt-4 text-lg">
          Kancha Bazar - Bringing daily market prices to your fingertips.
        </p>
      </div>

      {/* Mission */}
      <section className="bg-white shadow-lg rounded-xl p-6 mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">🎯 Our Mission</h2>
        <p className="text-gray-600 leading-relaxed">
          Our mission is to make local market price updates easily accessible online. 
          We want users to conveniently view daily prices, compare them, and make informed purchasing decisions—all from one platform.
        </p>
      </section>

      {/* Values */}
      <section className="bg-white shadow-lg rounded-xl p-6 mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">💡 Our Core Values</h2>
        <ul className="list-disc pl-6 text-gray-600 space-y-2">
          <li>Transparency in local pricing</li>
          <li>Community-driven data accuracy</li>
          <li>User-friendly design & functionality</li>
        </ul>
      </section>

      {/* Team Members */}
      <section className="mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">👨‍💻 Meet the Team</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300"
            >
              <figure>
                <img
                  src={member.img}
                  alt={member.name}
                  className="h-52 w-full object-cover rounded-t-xl"
                />
              </figure>
              <div className="p-4 text-center">
                <h3 className="text-xl font-semibold">{member.name}</h3>
                <p className="text-gray-500">{member.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Future Plans */}
      <section className="bg-white shadow-lg rounded-xl p-6 mb-10">
        <h2 className="text-2xl font-bold text-gray-800 mb-3">🚀 Our Future Vision</h2>
        <ul className="list-disc pl-6 text-gray-600 space-y-2">
          <li>Real-time price alert system</li>
          <li>Location-based price tracking</li>
          <li>Dedicated mobile app for buyers and sellers</li>
        </ul>
      </section>

      {/* Why Choose Us */}
      <section className="bg-green-50 shadow-inner rounded-xl p-6">
        <h2 className="text-2xl font-bold text-green-700 mb-3">💼 Why Choose Kancha Bazar?</h2>
        <p className="text-gray-700 leading-relaxed">
          We are passionate about solving real-world problems. With Kancha Bazar, users get accurate, real-time market data, intuitive UI, and a commitment to transparency. Our platform is built for communities, vendors, and everyday shoppers who want more control and clarity in their local shopping experience.
        </p>
      </section>
    </motion.div>
  );
};

export default AboutUs;
