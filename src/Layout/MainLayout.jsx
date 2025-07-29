import React, { Suspense } from 'react';
import NavBar from '../components/NavBar';
import { Outlet } from 'react-router';
import Footer from '../components/Footer';
import LoadingPages from '../Pages/LoadingPages';

const MainLayout = () => {
    return (
        <div className='min-h-screen flex flex-col'>
            <NavBar></NavBar>
            <div className='flex-grow'>
               <Suspense fallback={<LoadingPages></LoadingPages>}>
                 <Outlet></Outlet>
               </Suspense>
            </div>
            <Footer></Footer>
        </div>
    );
};

export default MainLayout;