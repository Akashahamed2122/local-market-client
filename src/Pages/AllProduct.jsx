import { useQuery } from '@tanstack/react-query';
import React from 'react';
import UseAxiosSecure from '../Hooks/UseAxiosSecure';

const AllProduct = () => {

    const axiosSecure = UseAxiosSecure()

    const {isPending, isError, data, error}=useQuery({
        queryKey:['allProduct'],
        queryFn: async()=>{
            const res = await axiosSecure.get(`/products`)
            return res.data

        }
    })

    console.log(data)


    return (
        <div>
            <h1>All product {data?.length} </h1>
        </div>
    );
};

export default AllProduct;