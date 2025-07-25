import React, { useEffect, useState } from 'react';
import UseAuth from '../Hooks/UseAuth';
import UseAxios from '../Hooks/UseAxios';
import { FaStar } from 'react-icons/fa';

const ReviewSection = ({ productId }) => {
  const { user } = UseAuth();
  const axios = UseAxios();

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(null);
  const [comment, setComment] = useState('');
  const [reviews, setReviews] = useState([]);

  const fetchReviews = async () => {
    try {
      const res = await axios.get(`/reviews/${productId}`);
      setReviews(res.data);
    } catch (err) {
      console.error('❌ Fetch review error:', err);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!user?.email) {
      alert('❌ লগইন করুন রিভিউ দেওয়ার জন্য');
      return;
    }

    if (rating === 0) {
      alert('⭐ রেটিং দিন');
      return;
    }

    const reviewData = {
      userEmail: user.email,
      userName: user.name || user.email,  // username নিয়ে আসলাম
      productId,
      rating,
      comment,
    };

    try {
      const res = await axios.post('/reviews', reviewData);
      if (res.status === 201) {
        alert('✅ রিভিউ দেওয়া হয়েছে');
        setRating(0);
        setComment('');
        fetchReviews();
      }
    } catch (err) {
      console.error('❌ Review error:', err);
      alert('রিভিউ জমা দিতে সমস্যা হয়েছে');
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [productId]);

  const displayStars = (ratingValue) => {
    return [...Array(5)].map((star, index) => {
      const starNumber = index + 1;
      return (
        <FaStar
          key={index}
          className={starNumber <= ratingValue ? 'text-yellow-400 inline' : 'text-gray-300 inline'}
          size={16}
        />
      );
    });
  };

  return (
    <div className="space-y-8 mt-12 max-w-3xl mx-auto bg-white p-6 rounded-lg shadow-lg">
      <h2 className="text-2xl font-semibold border-b pb-2 mb-6">📝 Leave a Review</h2>
      <form onSubmit={handleReviewSubmit} className="space-y-5">
        <div>
          <label className="block mb-2 font-medium">Rating:</label>
          <div className="flex space-x-2">
            {[...Array(5)].map((star, index) => {
              const starNumber = index + 1;
              return (
                <FaStar
                  key={index}
                  className={`cursor-pointer transition-colors duration-200 ${
                    starNumber <= (hover || rating) ? 'text-yellow-400' : 'text-gray-300'
                  }`}
                  onClick={() => setRating(starNumber)}
                  onMouseEnter={() => setHover(starNumber)}
                  onMouseLeave={() => setHover(null)}
                  size={32}
                />
              );
            })}
          </div>
        </div>
        <div>
          <label className="block mb-2 font-medium">Comment:</label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            className="border border-gray-300 rounded-md p-3 w-full resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
            rows={5}
            placeholder="আপনার মতামত লিখুন..."
            required
          />
        </div>
        <button
          type="submit"
          className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-semibold py-3 rounded-md transition"
        >
          ✍️ Submit Review
        </button>
      </form>

      {/* Existing Reviews */}
      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-4 border-b pb-2">🗣️ User Reviews</h3>
        {reviews.length === 0 ? (
          <p className="text-gray-500 italic text-center py-6">কোন রিভিউ নেই</p>
        ) : (
          <ul className="space-y-6">
            {reviews.map((rev, idx) => (
              <li
                key={idx}
                className="border border-gray-200 rounded-lg p-5 shadow-sm hover:shadow-md transition"
              >
                <div className="flex justify-between items-center mb-2">
                  <p className="font-semibold text-yellow-700">{rev.userName || rev.userEmail}</p>
                  <p className="text-sm text-gray-400">
                    {new Date(rev.createdAt || rev.date).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center mb-3">{displayStars(rev.rating)}</div>
                <p className="text-gray-700 italic">"{rev.comment}"</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ReviewSection;
