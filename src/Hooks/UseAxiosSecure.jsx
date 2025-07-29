import React from 'react';
import axios from 'axios';
import UseAuth from './UseAuth';

const axiosSecure = axios.create({
    baseURL:`https://local-market-server.vercel.app`,


})



const UseAxiosSecure = () => {
    const {user}=UseAuth()
    axiosSecure.interceptors.request.use((config)=>{
        config.headers.Authorization=`bearer ${user?.accessToken}`
        return config
    },error=>{
        
        return Promise.reject(error);
    })
    return axiosSecure
};

export default UseAxiosSecure;