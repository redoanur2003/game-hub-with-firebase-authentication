import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Loader, Search } from 'lucide-react';
import AllGameData from './AllGameData';
import DotLoading from '../../Components/Loading/DotLoader';
const GamePage = () => {
    const gameApp = useLoaderData();
    const [search, setSearch] = useState('');
    const [filteredApps, setFilteredApps] = useState(gameApp);
    const [loader, setLoader] = useState(false)

    useEffect(() => {
        setLoader(true);
        const delay = setTimeout(() => {
            const result = gameApp.filter(app =>
                app.title.toLowerCase().includes(search.toLowerCase())
            );
            setLoader(false);
            setFilteredApps(result);
        }, 400);

        return () => clearTimeout(delay);
    }, [search, gameApp]);


    // console.log(gameApp)
    return (
        <div className='p-1 md:p-20'>
            <h1 className='font-bold text-center text-2xl md:text-5xl'>Available game in our game hub</h1>
            <div className='flex flex-col md:flex-row justify-between items-center mt-8 gap-4'>
                <p className='text-gray-700 text-lg'> ({filteredApps.length}) Game found</p>

                <div className='flex items-center border-2 border-gray-400 rounded-lg overflow-hidden w-full md:w-1/3'>
                    <Search className='mx-2 text-gray-600' />
                    <input type='search' placeholder='Search Game' value={search} onChange={e => setSearch(e.target.value)}
                        className='w-full p-2 outline-none text-gray-700'></input>
                </div>
            </div>

            {loader ? (
                <div className='flex justify-center mt-16'>
                    <DotLoading></DotLoading>
                </div>
            ) : filteredApps.length > 0 ? (
                <div className='grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 mt-10 gap-x-6 gap-y-8'>
                    {filteredApps.map(allData => (
                        <AllGameData key={allData.id} allData={allData}></AllGameData>
                    ))}
                </div>
            ) : (
                <h3 className='text-center text-red-500 text-3xl font-semibold mt-12'>No Game Found</h3>
            )}

        </div>
    );
};

export default GamePage;