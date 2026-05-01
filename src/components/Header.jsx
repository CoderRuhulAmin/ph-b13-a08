import React from 'react';
import Navbar from './Navbar';

const Header = () => {
    return (
            <header className='bg-base-100 sticky top-0 z-50 shadow-sm'>
                <div className='container mx-auto'>
                    <Navbar />
                </div>
            </header>
    );
};

export default Header;