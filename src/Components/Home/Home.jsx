import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import foot from '../../assets/OIP.webp';
import eaSpores from '../../assets/eaSports.webp';
import candy from '../../assets/candy.webp';
import { NavLink, useLoaderData } from 'react-router';
import Newsletter from './Newsletter/Newsletter';
import { motion } from 'framer-motion';

const Home = () => {
    const settings = {
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2500,
    };
    const [popular, setPopular] = useState([]);
    const data = useLoaderData();
    // console.log(data);
    useEffect(() => {
        const highRate = data.sort((a, b) => b.ratings - a.ratings);
        setPopular(highRate);
    }, [data])

    // console.log('Popular app', popular);

    return (
        <>
            <div>
                <h1 className="text-center text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-[#ff0080] via-[#ff8c00] to-[#40e0d0] animate-pulse tracking-widest">
                    Here are different types of games and some information about them </h1>
            </div>

            <div className='w-11/12 mx-auto my-6'>
                {/* Banner side */}
                <div className=''>
                    <Slider {...settings}>
                        <motion.div className='relative'
                            initial={{ opacity: 0, y: 40, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                                duration: 0.6,
                                ease: [0.25, 0.8, 0.25, 1],
                            }}
                            viewport={{ once: true, amount: 0.3 }}
                            whileHover={{
                                scale: 1.05,
                                transition: { duration: 0.2 },
                            }}  >
                            <img className='h-[140px] md:h-[350px] w-full object-cover rounded-lg' src={foot} alt="Football Game" />
                            <div className='bottom-2 md:left-2 md:bottom-6 left-6 absolute bg-black px-4 py-2 rounded'>
                                <h2 className='text-xs md:text-2xl text-white font-semibold'>eFootball 2025</h2>
                                <p className='text-[10px] md:text-sm text-gray-300'>Experience next-gen football!</p>
                            </div>
                        </motion.div>

                        <motion.div className='relative'
                            initial={{ opacity: 0, y: 40, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                                duration: 0.6,
                                ease: [0.25, 0.8, 0.25, 1],
                            }}
                            viewport={{ once: true, amount: 0.3 }}
                            whileHover={{
                                scale: 1.05,
                                transition: { duration: 0.2 },
                            }}>
                            <img className='h-[140px] md:h-[350px] w-full object-cover rounded-lg' src={eaSpores} alt="EA Sports" />
                            <div className='bottom-2 md:left-2 md:bottom-6 left-6 absolute bg-black px-4 py-2 rounded'>
                                <h2 className='text-xs md:text-2xl text-white font-semibold'>EA Sports FC 24</h2>
                                <p className='text-[10px] md:text-sm text-gray-300'>Feel the power of the pitch.</p>
                            </div>
                        </motion.div>

                        <motion.div className='relative'
                            initial={{ opacity: 0, y: 40, scale: 0.9 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            transition={{
                                duration: 0.6,
                                ease: [0.25, 0.8, 0.25, 1],
                            }}
                            viewport={{ once: true, amount: 0.3 }}
                            whileHover={{
                                scale: 1.05,
                                transition: { duration: 0.2 },
                            }}>
                            <img className='h-[140px] md:h-[350px] w-full  object-cover rounded-lg' src={candy} alt="Candy Crush" />
                            <div className='bottom-2 md:left-2 md:bottom-6 left-6 absolute bg-black px-4 py-2 rounded'>
                                <h2 className='text-xs md:text-2xl text-white font-semibold'>Candy Crush Saga</h2>
                                <p className='text-[10px] md:text-sm text-gray-300'>Sweet puzzles await you!</p>
                            </div>
                        </motion.div>
                    </Slider>
                </div>

                {/* Popular Games Section */}
                <div className='mt-5'>
                    <h1 className='text-2xl font-bold mb-4 text-info'>Popular Games</h1>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {popular.slice(0, 4).map((item) => (
                            <NavLink key={item.id} to={`/game/${item.id}`}>
                                <motion.div
                                    className="relative border rounded-lg overflow-hidden shadow-2xl transition hover:shadow-neon"
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.6, delay: 0.2 }}
                                    whileHover={{ scale: 1.05 }}
                                >
                                    <img
                                        className='w-full h-32 sm:h-40 md:h-[150px] object-cover'
                                        src={item.coverPhoto}
                                        alt={item.title}
                                    />
                                    <div className='bottom-2 md:left-2 md:bottom-2 left-2 absolute px-2 w-full flex justify-between'>
                                        <motion.div
                                            initial={{ y: 10 }}
                                            animate={{ y: 0 }}
                                            whileHover={{ scale: 1.1 }}
                                            className=' bg-gray-400 rounded px-2 py-1'>
                                            <h2 className='text-xs md:text-xl text-white font-normal'>{item.title}</h2>
                                            <p className='text-[10px] md:text-sm text-gray-300'>{item.category}</p>
                                        </motion.div>
                                        <div className='rounded px-2 py-1 items-center'>
                                            <motion.button
                                                initial={{ y: 10 }}
                                                animate={{ y: 0 }}
                                                whileHover={{ scale: 1.1 }}
                                                whileTap={{ scale: 0.9 }}
                                                className='btn'>
                                                View details
                                            </motion.button>
                                        </div>
                                    </div>
                                </motion.div>
                            </NavLink>
                        ))}
                    </div>
                </div>
            </div>

            {/* Newsletter Section */}
            <div className='w-11/12 mx-auto'>
                <Newsletter></Newsletter>
            </div>
        </>
    );
};

export default Home;