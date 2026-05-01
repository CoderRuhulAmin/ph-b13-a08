import React from 'react';
import { FaGithub, FaGoogle } from 'react-icons/fa';

const RightSidebar = () => {
    return (
        <div className='flex flex-col gap-2 my-4 px-4 py-2'>
            <button className='btn border-blue-500 text-blue-500'>
                <FaGoogle /> Login with Google
            </button>
            <button className='btn'>
                <FaGithub /> Login with GitHub
            </button>
        </div>
    );
};

export default RightSidebar;