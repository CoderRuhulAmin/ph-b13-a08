import AnimalCard from '@/components/animals/AnimalCard';
import AnimalDetailsCard from '@/components/animals/AnimalDetailsCard';
import { getAllAnimals, getAnimalById } from '@/lib/api';
import React from 'react';

const AnimalsDetailsById = async ({ params }) => {

    const { id } = await params;
    // console.log("Params Id: ", id);

    const animal = await getAnimalById(id);
    console.log("Animal Details: ", animal);

    const animals = await getAllAnimals()
    console.log("All Animals: ", animals);

    return (
        <main className='bg-base-200'>
            <section className="py-12">
                <div className="container mx-auto">
                    <div className="px-4 py-2 font-medium">
                        <h3 className="text-3xl font-bold text-purple-500 mb-5">Animals Details</h3>
                    </div>

                    <div className="bg-base-100 shadow-xl rounded-2xl overflow-hidden">
                        <AnimalDetailsCard animal={animal} />
                    </div>

                </div>
            </section>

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
        </main>
    );
};

export default AnimalsDetailsById;