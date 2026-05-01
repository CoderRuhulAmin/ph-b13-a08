import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { CiBookmark, CiShare2 } from 'react-icons/ci';
import { FaEye } from 'react-icons/fa';
import { IoIosStar } from 'react-icons/io';

const AnimalCard = ({ animal }) => {
    return (
        <div className="card bg-base-100 shadow-xl">
            <figure>
                <Image
                    src={animal.image}
                    alt={animal.name}
                    width={300}
                    height={200}
                    className='w-full h-auto'
                />
            </figure>

            <div className="card-body">
                <h2 className="card-title">{animal.name}</h2>
                <p>Price: {animal.price} BDT</p>
                <p>Location: {animal.location}</p>

                <div className="card-actions justify-end">
                    <Link
                        href={`/animals/${animal.id}`}
                        className="btn btn-primary btn-sm"
                    >
                        Details
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AnimalCard;