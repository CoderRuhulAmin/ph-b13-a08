import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const AnimalDetailsCard = ({ animal }) => {
    return (
        <div>

            <div className="grid md:grid-cols-2 gap-8 p-6">

                {/* Image Section */}
                <div className="relative">
                    <Image
                        src={animal.image}
                        alt={animal.name}
                        width={600}
                        height={400}
                        className="w-full h-auto object-cover rounded-xl"
                    />

                    {/* Category Badge */}
                    <span className="absolute top-4 left-4 badge badge-primary badge-lg">
                        {animal.category}
                    </span>
                </div>

                {/* Info Section */}
                <div className="flex flex-col justify-between">

                    <div>
                        <h1 className="text-3xl md:text-4xl font-bold mb-2">
                            {animal.name}
                        </h1>

                        <p className="text-gray-500 mb-4">
                            {animal.description}
                        </p>

                        {/* Info Grid */}
                        <div className="grid grid-cols-2 gap-4 text-sm">
                            <div className="bg-base-200 p-3 rounded-lg">
                                <p className="font-semibold">Type</p>
                                <p>{animal.type}</p>
                            </div>

                            <div className="bg-base-200 p-3 rounded-lg">
                                <p className="font-semibold">Breed</p>
                                <p>{animal.breed}</p>
                            </div>

                            <div className="bg-base-200 p-3 rounded-lg">
                                <p className="font-semibold">Age</p>
                                <p>{animal.age} years</p>
                            </div>

                            <div className="bg-base-200 p-3 rounded-lg">
                                <p className="font-semibold">Weight</p>
                                <p>{animal.weight} kg</p>
                            </div>

                            <div className="bg-base-200 p-3 rounded-lg col-span-2">
                                <p className="font-semibold">Location</p>
                                <p>{animal.location}</p>
                            </div>
                        </div>
                    </div>

                    {/* Price + CTA */}
                    <div className="mt-6 flex items-center justify-between bg-base-200 p-4 rounded-xl">
                        <div>
                            <p className="text-sm text-gray-500">Price</p>
                            <p className="text-2xl font-bold text-primary">
                                ৳ {animal.price.toLocaleString()}
                            </p>
                        </div>

                        <button className="btn btn-primary btn-lg">
                            Book Now
                        </button>
                    </div>

                </div>
            </div>
        </div>

    );
};

export default AnimalDetailsCard;