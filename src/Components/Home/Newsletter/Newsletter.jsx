import React, { useEffect, useState } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { NavLink } from 'react-router';
import { motion } from 'framer-motion';

const SampleNextArrow = ({ onClick }) => (
    <div
        className="absolute right-4 top-1/2 transform -translate-y-1/2 cursor-pointer bg-accent text-white p-2 rounded-full shadow-md hover:scale-110 transition"
        onClick={onClick}
    >
        <ArrowRight></ArrowRight>
    </div>
);

const SamplePrevArrow = ({ onClick }) => (
    <div
        className="absolute left-4 top-1/2 transform -translate-y-1/2 cursor-pointer bg-accent text-white p-2 rounded-full shadow-md hover:scale-110 transition"
        onClick={onClick}
    >
        <ArrowLeft></ArrowLeft>
    </div>
);

const Newsletter = () => {
    const [data, setData] = useState([]);
    const [news, setNews] = useState([]);

    useEffect(() => {
        fetch('/gameData.json')
            .then(res => res.json())
            .then(info => setData(info));
        fetch('/gameNews.json')
            .then(res => res.json())
            .then(info => setNews(info));
    }, [])
    // console.log(data);
    // console.log(news);

    const settings = {
        infinite: true,
        speed: 1000,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2500,
        nextArrow: <SampleNextArrow />,
        prevArrow: <SamplePrevArrow />,
    };
    return (
        <>
            <div className='grid grid-cols-8 gap-2'>
                <div className='col-span-6'>
                    <h1 className='text-sm md:text-2xl text-green-400 font-black mx-0 my-2'>  News: About upcoming update and new feature</h1>
                    <Slider {...settings}>
                        {news.map(info =>
                            <div key={info.id} className='relative left-2'>
                                <img className='h-[140px] md:h-[350px] w-full md:w-[1080px] object-cover rounded-lg' src={info.image} alt="" />
                                <div className='bottom-1 md:bottom-6 left-1 md:left-6 absolute bg-black px-4 py-0 md:py-2 rounded'>
                                    <h2 className='text-xs md:text-2xl text-white font-semibold'>{info.title}</h2>
                                    <p className='text-[10px] md:text-sm text-gray-300'>{info.date}</p>
                                    <p className='text-[10px] md:text-sm text-gray-300'>{info.description}</p>
                                </div>
                            </div>
                        )
                        }
                    </Slider>
                    <h1 className='text-success font-bold text-2xl mt-5'>Recommended for you</h1>
                </div>
                <div className='col-span-2'>
                    <h1 className='text-sm md:text-2xl text-cyan-200 font-black mx-0'>  Event:New battle</h1>
                    <div className='grid grid-cols-2 md:grid-cols-1 gap-2'>
                        {news.slice(0, 2).map(info =>
                            <div key={info.id} className='relative card mt-3'>
                                <img className='h-[150px] md:h-[200px]  w-[150px] md:w-auto object-cover rounded-lg' src={info.image} alt="" />
                            </div>
                        )
                        }
                    </div>
                </div>
            </div>

            <div className='grid grid-cols-2 md:grid-cols-4 gap-2 mt-2'>
                {data.slice(0, 8).map(game => (
                    <NavLink key={game.id} to={`/game/${game.id}`}>
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.4, delay: 0.2 }}
                            whileHover={{
                                scale: 1.1,
                                transition: { duration: 0.3, ease: "easeInOut" }
                            }}
                            whileTap={{ scale: 0.9 }}

                            className='card'>
                            <img className='h-[200px] w-auto object-cover rounded-lg' src={game.coverPhoto} alt="" />
                            <div className='flex justify-between bg-cyan-200 rounded-lg mt-2 items-center'>
                                <p className='text-xs md:text-xl font-bold'>{game.title}</p>
                                <motion.p
                                    initial={{ y: 10 }}
                                    animate={{ y: 0 }}
                                    whileHover={{ scale: 0.7 }}
                                    whileTap={{ scale: 0.9 }}
                                    className='text-xs btn bg-green-300 font-normal'>Download</motion.p>
                            </div>
                        </motion.div>
                    </NavLink>
                ))}

            </div>
            <div className='mt-2 p-2 flex justify-center items-center'>
                <NavLink to='/game'><button className='btn btn-primary px-2'>Sell all <ArrowRight></ArrowRight></button></NavLink>
            </div>
        </>
    );
};

export default Newsletter;