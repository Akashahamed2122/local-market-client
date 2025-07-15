import { useQuery } from '@tanstack/react-query';
import React from 'react';
import UseAuth from '../Hooks/UseAuth';

const MyProduct = () => {

    const {user}=UseAuth()


    const {}=useQuery({
        queryKey:['myProduct', user.email]
    })


    return (
        <div>
            
        </div>
    );
};

export default MyProduct;