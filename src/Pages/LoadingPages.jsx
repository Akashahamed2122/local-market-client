import React from 'react';
import Lottie from 'lottie-react';
import animationData from '../assets/Farmers.json'; // JSON ফাইল যা লোড হবে

const LoadingPages = () => {
    return (
        <div style={{ width: '300px', margin: '0 auto' }}>
            <Lottie animationData={animationData} loop={true} />
        </div>
    );
};

export default LoadingPages;
