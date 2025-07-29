import React from "react";
import Slider from "react-slick";
import { motion, AnimatePresence } from "framer-motion";
import { FaQuoteLeft, FaQuoteRight } from "react-icons/fa";
import { FiStar, FiChevronLeft, FiChevronRight } from "react-icons/fi";

const testimonials = [
  {
    id: 1,
    name: "Nigel Nigel",
    role: "Customer",
    rating: 4.5,
    text: "Adipiscing bibendum est ultricies integr quis. It’s Tortor at risus viverra adipiscing. Nulla facil mor tempus iaculis urna id volutpat lacus. Hac habi tasse platea dictumst quisque",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
  {
    id: 2,
    name: "Robert Deni",
    role: "Customer",
    rating: 3.5,
    text: "Adipiscing bibendum est ultricies integr quis. It’s Tortor at risus viverra adipiscing. Nulla facil mor tempus iaculis urna id volutpat lacus. Hac habi tasse platea dictumst quisque",
    image: "https://randomuser.me/api/portraits/men/12.jpg",
  },
  {
    id: 3,
    name: "Sarah Johnson",
    role: "Customer",
    rating: 5,
    text: "Adipiscing bibendum est ultricies integr quis. It’s Tortor at risus viverra adipiscing. Nulla facil mor tempus iaculis urna id volutpat lacus. Hac habi tasse platea dictumst quisque",
    image: "https://randomuser.me/api/portraits/women/65.jpg",
  },
];

const renderStars = (rating) => {
  const stars = [];
  for (let i = 1; i <= 5; i++) {
    stars.push(
      <FiStar
        key={i}
        className={`${
          i <= rating ? "text-yellow-500 fill-yellow-500" : "text-gray-300"
        } ${i > rating && i - 0.5 <= rating ? "text-yellow-500" : ""}`}
      />
    );
  }
  return stars;
};

const TestimonialCarousel = () => {
  const settings = {
    dots: true,
    infinite: true,
    arrows: true,
    autoplay: true,
    speed: 800,
    autoplaySpeed: 5000,
    slidesToShow: 3,
    slidesToScroll: 1,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2 },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1 },
      },
    ],
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-[#eaf7ec] py-20 px-4 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ y: 20 }}
          whileInView={{ y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <motion.p 
            whileHover={{ scale: 1.05 }}
            className="text-red-500 italic font-semibold inline-block"
          >
            Testimonials
          </motion.p>
          <motion.h2 
            className="text-4xl font-bold mt-2"
            whileHover={{ scale: 1.02 }}
          >
            What Our Customers Say
          </motion.h2>
        </motion.div>

        <Slider {...settings}>
          {testimonials.map((item) => (
            <motion.div 
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="px-4"
            >
              <motion.div 
                whileHover={{ y: -5 }}
                className="bg-white h-full p-6 rounded-xl shadow-md relative hover:shadow-lg transition-all"
              >
                <div className="flex items-center gap-2 text-xl">
                  {renderStars(item.rating)}
                  <span className="text-black text-base ml-1">{item.rating}</span>
                </div>
                
                <motion.p 
                  className="text-gray-600 mt-4 text-sm"
                  whileHover={{ scale: 1.01 }}
                >
                  {item.text}
                </motion.p>

                <motion.div 
                  className="flex items-center gap-4 mt-6"
                  whileHover={{ x: 5 }}
                >
                  <motion.img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover"
                    whileHover={{ scale: 1.1 }}
                  />
                  <div>
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-sm text-gray-500">{item.role}</p>
                  </div>
                </motion.div>

                <motion.div 
                  className="absolute bottom-4 right-4 text-[3rem] text-green-100 leading-none"
                  whileHover={{ scale: 1.1 }}
                >
                  <FaQuoteLeft className="inline" />
                  <FaQuoteRight className="inline" />
                </motion.div>
              </motion.div>
            </motion.div>
          ))}
        </Slider>
      </div>
    </motion.div>
  );
};

// Custom Arrow Components with animations
const PrevArrow = (props) => {
  const { onClick } = props;
  return (
    <motion.div
      onClick={onClick}
      className="absolute left-0 top-1/2 z-10 -translate-y-1/2 cursor-pointer"
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="bg-white p-2 rounded-full shadow-lg">
        <FiChevronLeft className="text-green-600 text-xl" />
      </div>
    </motion.div>
  );
};

const NextArrow = (props) => {
  const { onClick } = props;
  return (
    <motion.div
      onClick={onClick}
      className="absolute right-0 top-1/2 z-10 -translate-y-1/2 cursor-pointer"
      whileHover={{ scale: 1.2 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="bg-white p-2 rounded-full shadow-lg">
        <FiChevronRight className="text-green-600 text-xl" />
      </div>
    </motion.div>
  );
};

export default TestimonialCarousel;