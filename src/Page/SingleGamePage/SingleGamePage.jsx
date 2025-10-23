import { Download, Star } from 'lucide-react';
import React from 'react';
import { NavLink, useLoaderData, useParams } from 'react-router';

const SingleGamePage = () => {
    const { id } = useParams();
    // console.log(id);
    const data = useLoaderData();
    const findGame = data.find(game => game.id === id);
    console.log(findGame);
    const { coverPhoto, title, ratings, category, description, downloadLink, developer } = findGame;


    return (
        <div className="p-4">
            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 md:gap-20 p-4 border-b-2 border-gray-300">
                <div>
                    <div className="bg-white shadow-md p-3 rounded-xl">
                        <img className="w-40 sm:w-56 md:w-64 object-cover" src={coverPhoto} alt={title} />
                    </div>
                    <div className="flex gap-2 mt-3">
                        <NavLink to={downloadLink}>
                            <div className='flex gap-2'>
                                <p className="text-black text-lg font-semibold flex gap-1">Downloads <Download></Download></p>
                            </div>
                        </NavLink>

                        <div className='flex gap-2 '>

                            <p className="text-gray-500 text-lg font-semibold">Ratings:</p>
                            <h3 className="text-lg font-semibold flex gap-1">{ratings} <Star className='bg-amber-200 rounded-field'></Star></h3>
                        </div>
                    </div>
                </div>

                <div className="flex-1 w-full">
                    <div className="border-b border-gray-300 pb-2 mb-4 text-center md:text-left">
                        <h3 className="text-2xl font-semibold">Apps name: {title}</h3>
                    </div>
                    <div className='flex gap-2'>
                        <p className="text-gray-600 text-lg">Developed by: {developer}</p>
                        <p className="text-gray-600 text-lg">Category: {category}</p>
                    </div>
                </div>
                <div className="p-6 md:p-10">
                    <h3 className="text-2xl font-semibold mb-2">Description</h3>
                    <p className="text-gray-600 text-2xl">{description}</p>
                </div>
            </div>
        </div>
    );
};

export default SingleGamePage;