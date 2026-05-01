import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark, CiShare2 } from 'react-icons/ci';
import { FaEye } from 'react-icons/fa';
import { IoIosStar } from 'react-icons/io';

const AnimalCard = ({ animal }) => {
    return (
        <div className="card bg-base-100 shadow-sm mt-2 p-4 overflow-hidden">
            <div className="card lg:card-side">
                <figure>
                    <Image
                        src={animal.image}
                        alt={animal.name}
                        width={300}
                        height={200}
                        className='w-full h-auto'
                    />
                </figure>
                <div className="card-body px-0 lg:px-4 lg:py-0">
                    <div className='grid grid-cols-12 gap-2'>
                        <div className='col-span-10'>
                            <h2 className="card-title text-xl">{animal.name}</h2>
                        </div>
                        <div className='col-span-2 flex justify-end items-center gap-1'>
                            <CiBookmark className='text-xl'/>
                            <CiShare2 className='text-xl'/>
                        </div>
                    </div>
                    <p className='text-md'>{animal.description}</p>
                    <div className="card-actions justify-end">
                        <Link href={`/animals/${animal.id}`}>
                            <button className='btn btn-secondary'>See Details</button>
                        </Link>
                        <Link href={`#`}>
                            <button className='btn btn-secondary'>Book Now</button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AnimalCard;