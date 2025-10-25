import React, { useEffect } from 'react';
import photo from '../../assets/A-Vibrant-Display-of-Trending-Thank-You-Message-1024x614-1.jpg'
import { motion } from 'framer-motion';


const Thanks = () => {
    useEffect(() => {
        document.title = "Thanks for visiting";
    }, []);
    return (
        <div>
            <div className='mx-auto p-2 my-auto bg-linear-to-r from-[#ff0080] via-[#ff8c00] to-[#40e0d0]'>
                <motion.div
                    initial={{ rotate: 360, scale: 1 }}
                    animate={{ rotate: 0, scale: 1 }}
                    transition={{ duration: 1 }}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className='card container flex justify-center items-center'>
                    <img className=' w-fit md:w-[300px]  h-[150px] md:h-[300px] rounded-xl' src={photo} alt="" />
                </motion.div>
                <h1 className='text-2xl text-info text-center p-3'>Thanks for visiting Our Game Hub</h1>
            </div>
        </div>
    );
};

export default Thanks;