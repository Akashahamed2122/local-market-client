import React from "react";
import Slider from "react-slick";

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
    name: "Nigel Nigel",
    role: "Customer",
    rating: 4.5,
    text: "Adipiscing bibendum est ultricies integr quis. It’s Tortor at risus viverra adipiscing. Nulla facil mor tempus iaculis urna id volutpat lacus. Hac habi tasse platea dictumst quisque",
    image: "https://randomuser.me/api/portraits/women/44.jpg",
  },
];

const renderStars = (rating) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const stars = [];

  for (let i = 0; i < fullStars; i++) stars.push(<span key={i}>⭐</span>);
  if (halfStar) stars.push(<span key="half">⭐</span>);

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
    <div className="bg-[#eaf7ec] py-20 px-4 relative overflow-hidden">
      <div className="text-center mb-12">
        <p className="text-red-500 italic font-semibold">Testimonials</p>
        <h2 className="text-4xl font-bold">What Our Customer Say</h2>
      </div>

      <div className="max-w-7xl mx-auto">
        <Slider {...settings}>
          {testimonials.map((item) => (
            <div key={item.id} className="px-4">
              <div className="bg-white h-full p-6 rounded-xl shadow-md relative">
                <div className="flex items-center gap-2 text-yellow-500 text-xl">
                  {renderStars(item.rating)}
                  <span className="text-black text-base">{item.rating}</span>
                </div>
                <p className="text-gray-600 mt-4 text-sm">{item.text}</p>

                <div className="flex items-center gap-4 mt-6">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold">{item.name}</h4>
                    <p className="text-sm text-gray-500">{item.role}</p>
                  </div>
                </div>

                <div className="absolute bottom-4 right-4 text-[3rem] text-green-100 leading-none">
                  <span>“</span>
                  <span>”</span>
                </div>
              </div>
            </div>
          ))}
        </Slider>
      </div>
    </div>
  );
};

export default TestimonialCarousel;
