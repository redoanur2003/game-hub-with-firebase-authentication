import React from 'react';
import { Link } from 'react-router';

const AllGameData = ({ allData }) => {
    const { coverPhoto, title, id, ratings } = allData;


    return (
        <div>
            <Link to={`/game/${id}`}>
                <div className='p-2 md:p-4 w-auto h-full bg-gray-300 rounded-xl shadow-xl'>
                    <img className={`p-0 md:p-2 md:bg-gray-500 md:w-auto h-full rounded-xl md:rounded-4xl`} src={coverPhoto} alt="" />
                    <div className='flex justify-between'>
                        <p className='font-black text-[12px]'>{title}</p>
                        <p className='text-xs'>Ratings: {ratings}</p>

                    </div>
                </div>
            </Link>
        </div>
    );
};

export default AllGameData;
