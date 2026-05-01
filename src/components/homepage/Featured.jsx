import React from 'react';
import AnimalCard from '../animals/AnimalCard';

const Featured = ({animals}) => {
    return (
        <section className="py-12">
            <div className="container mx-auto">
                <div className="px-4 py-2 font-medium">
                    <h3 className="text-3xl font-bold text-purple-500 mb-5">Featured Animals</h3>

                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
                    {
                        animals.length > 0 ? animals.slice(0, 4).map(animal => {
                            return (
                                <AnimalCard key={animal.id} animal={animal} />
                            )
                        }) : <h3 className="text-3xl font-semibold text-red-400">No Animal found!</h3>
                    }
                </div>
            </div>
        </section>
    );
};

export default Featured;