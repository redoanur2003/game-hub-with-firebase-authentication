import React, { useEffect } from 'react';
import { Link } from 'react-router';
import { motion } from 'framer-motion';

const AllGameData = ({ allData }) => {
    const { coverPhoto, title, id, ratings } = allData;
    useEffect(() => {
        document.title = "All games";
    }, []);
    return (
        <div>
            <Link to={`/game/${id}`}>
                <motion.div
                    className='p-2 md:p-4 w-auto h-64 md:h-80 bg-gray-300 rounded-xl shadow-xl'
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.2 }}
                    whileHover={{
                        scale: 1.1,
                        rotate: 1,
                        transition: { duration: 0.3, ease: "easeInOut" }
                    }}
                    whileTap={{ scale: 0.95 }}
                >
                    <img
                        className='w-full h-40 md:h-64 object-cover rounded-xl md:rounded-4xl'
                        src={coverPhoto}
                        alt={title}
                    />
                    <div className='md:flex justify-between mt-2'>
                        <p className='font-light text-xs md:text-xl'>{title}</p>
                        <p className='text-xl'>Ratings: {ratings}</p>
                    </div>
                </motion.div>

            </Link>
        </div>
    );
};

export default AllGameData;
