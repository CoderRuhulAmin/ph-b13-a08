import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import userAvatar from '@/assets/user.png';
import NavLink from './NavLink';

const Navbar = () => {

    const links = <>
        <li><NavLink href={'/'} className={`bg-purple-300 hover:bg-purple-200`}>Home</NavLink></li>
        <li><NavLink href={'/animals'} className={`bg-purple-300 hover:bg-purple-200`}>All Animals</NavLink></li>
    </>

    return (
        <nav className="navbar ">
            <div className="navbar-start">
                <Link href={'/'}>
                    <h1 className='text-3xl font-bold'>QurbaniHat</h1>
                    <p className='text-gray-700'>Livestock Booking Platform</p>
                </Link>
            </div>
            <div className="navbar-center hidden lg:flex">
                <ul className="menu menu-horizontal px-1 gap-2">
                    {links}
                </ul>
            </div>
            <div className="navbar-end space-x-2">
                <Image src={userAvatar} width={40} height={40} alt='user' />
                <button className='btn bg-purple-500 text-base-100'>
                    <Link href={'/'}>Logout</Link>
                </button>
                <button className='btn bg-purple-500 text-base-100'>
                    <Link href={'/login'}>Login</Link>
                </button>
                <button className='btn bg-purple-500 text-base-100'>
                    <Link href={'/register'}>Sign Up</Link>
                </button>
            </div>
        </nav>
    );
};

export default Navbar;