import React, { Suspense } from 'react';
import Banner from './Banner';
import ProductSection from '../Pages/ProductSection';
import AdvertiseMentSection from '../Pages/AdvertiseMentSection';
import DealBanner from '../Pages/DealBanner';
import TestimonialCarousel from '../Pages/TestimonialCarousel';
import LoadingPages from '../Pages/LoadingPages';

const Home = () => {
    return (
        <div>
           <Suspense fallback={<LoadingPages></LoadingPages>}>
             <Banner></Banner>
            <ProductSection></ProductSection>
            <AdvertiseMentSection></AdvertiseMentSection>
            <TestimonialCarousel></TestimonialCarousel>
            <DealBanner></DealBanner>
           </Suspense>
            
        </div>
    );
};

export default Home;