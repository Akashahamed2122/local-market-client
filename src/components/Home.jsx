import React from 'react';
import Banner from './Banner';
import ProductSection from '../Pages/ProductSection';
import AdvertiseMentSection from '../Pages/AdvertiseMentSection';
import DealBanner from '../Pages/DealBanner';
import TestimonialCarousel from '../Pages/TestimonialCarousel';

const Home = () => {
    return (
        <div>
            <Banner></Banner>
            <ProductSection></ProductSection>
            <AdvertiseMentSection></AdvertiseMentSection>
            <TestimonialCarousel></TestimonialCarousel>
            <DealBanner></DealBanner>
            
        </div>
    );
};

export default Home;