import { Download, Star } from 'lucide-react';
import React, { useEffect, useState } from 'react';
import { NavLink, useLoaderData, useParams } from 'react-router';
import { motion } from 'framer-motion';

const SingleGamePage = () => {
    const { id } = useParams();
    // console.log(id);
    const [similarGame, setSimilarGame] = useState([]);
    const data = useLoaderData();
    const findGame = data.find(game => game.id === id);
    // console.log(findGame);
    const { coverPhoto, title, ratings, category, description, downloadLink, developer } = findGame;

    useEffect(() => {
        const similar = data.filter(game => game.id !== id);
        const sameType = similar.filter(game => game.category === category);
        setSimilarGame(sameType);
    }, [data, id, category]);

    useEffect(() => {
        document.title = `${title}-game`;
    }, [title]);

    // console.log(similarGame);


    return (
        <div className=' p-6 md:p-10 mx-auto my-auto bg-linear-to-r from-[#ff0080] via-[#ff8c00] to-[#40e0d0]'>
            <div className="flex flex-col md:flex-row items-center md:items-start gap-10 border-b-2 border-gray-200 pb-10">
                <div className="flex flex-col items-center">
                    <div className="bg-white shadow-md rounded-2xl p-3">
                        <img
                            className="w-48 sm:w-64 md:w-72 object-cover rounded-xl"
                            src={coverPhoto}
                            alt={title}
                        />
                    </div>

                    <div className="flex items-center justify-center gap-6 mt-4">
                        <NavLink to={downloadLink} className="flex items-center gap-2">
                            <p className="text-info text-lg font-semibold flex items-center gap-1">
                                Downloads <Download></Download>
                            </p>
                        </NavLink>

                        <div className="flex items-center gap-2">
                            <p className="text-success text-lg font-semibold">Ratings:</p>
                            <span className="text-lg font-semibold flex items-center gap-1">
                                {ratings}
                                <Star className="fill-amber-400"></Star>
                            </span>
                        </div>
                    </div>
                </div>

                <div className="flex-1">
                    <h2 className="text-3xl font-bold mb-4 text-center md:text-left border-b border-gray-300 pb-2">
                        App Name: <span className="text-blue-600">{title}</span>
                    </h2>

                    <div className="flex flex-wrap gap-4 text-lg text-info mb-6">
                        <p>
                            <span className="font-semibold text-success">Developed by:</span> {developer}
                        </p>
                        <p>
                            <span className="font-semibold text-info">Category:</span> {category}
                        </p>
                    </div>

                    <div>
                        <h3 className="text-2xl font-semibold mb-2 text-success">Description</h3>
                        <p className="text-white leading-relaxed text-lg">
                            {description}
                        </p>
                    </div>
                </div>
            </div>
            <div className='flex justify-center items-center '>
                <h1 className='bg-violet-500 text-yellow-300 rounded text-3xl mt-8 w-fit text-center p-2'>Related Type Of Game</h1>
            </div>
            <div className='grid grid-cols-2 md:grid-cols-4 gap-2 mt-2'>
                {similarGame.map(game => (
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
                                <p className='text-xl font-bold'>{game.title}</p>
                                <motion.p
                                    initial={{ y: 10 }}
                                    animate={{ y: 0 }}
                                    whileHover={{ scale: 0.8 }}
                                    whileTap={{ scale: 0.9 }}
                                    className='text-xs btn bg-green-300 font-normal'>Download</motion.p>
                            </div>
                        </motion.div>
                    </NavLink>
                ))}

            </div>
        </div>
    );
};

export default SingleGamePage;