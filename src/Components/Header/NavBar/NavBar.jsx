import { use, useState } from 'react';
import pageLogo from '../../../assets/GameHub-Emulator-Official-Logo.webp';
import { Link, NavLink } from 'react-router';
import { Menu, X } from 'lucide-react';
import { AuthContext } from '../../../Auth/AuthContex/AuthContex';

const NavBar = () => {
    const [state, setState] = useState(false);
    const { user, logOut } = use(AuthContext);
    console.log(user);

    const handleSignOut = () => {
        logOut()
            .then(result => {
                console.log('Sign out successful,', result)
            })
            .catch((error) => {
                console.log(error.message)
            })
    }
    return (
        <nav className="p-4 flex justify-between items-center">
            <div>
                <div className="flex items-center gap-x-2">
                    <img className="w-10 h-10" src={pageLogo} alt="PageLogo" />
                    <h1 className="text-xl font-bold">
                        <NavLink to="/">GameHub</NavLink>
                    </h1>
                </div>
                <div className="md:hidden relative" onClick={() => setState(!state)}>
                    {state ? <X></X> : <Menu></Menu>}

                    <ul
                        className={`absolute bg-white rounded-lg p-2 shadow-lg duration-1000 ${state ? 'grid grid-2' : 'hidden'}`}>
                        <li><NavLink to="/">Home</NavLink></li>
                        <li><NavLink to="/game">Game</NavLink></li>

                    </ul>
                </div>
            </div>

            <div className="flex items-center">
                <ul className="hidden md:flex gap-6">
                    <li className="hover:text-cyan-300 hover:underline">
                        <NavLink to="/">Home</NavLink></li>

                    <li className="hover:text-cyan-300 hover:underline">
                        <NavLink to="/game">Game</NavLink></li>

                    <li className="hover:text-cyan-300 hover:underline">
                        <NavLink to="/profile">Profile</NavLink></li>
                </ul>
            </div>
            <div className='flex gap-4'>
                <span>{user ? <NavLink to="/profile">
                    <img className='w-12 h-12 rounded-3xl' src={user.photoURL} alt="Profile" />
                </NavLink>
                    : <img className='w-12 h-12 rounded-3xl' src='No image' alt="No image" />}
                </span>
                <div>
                    {user ? <button onClick={handleSignOut} className='btn btn-primary'>Sign Out</button> :
                        <div className='flex gap-2'>
                            <Link to='/login'><button className='btn btn-primary'>Login</button></Link>
                            <Link to='/register'><button className='btn btn-primary'>Register</button></Link>
                        </div>}
                </div>
            </div>
        </nav>
    );
};

export default NavBar;
