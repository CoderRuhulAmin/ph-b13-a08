import AnimalCard from "@/components/animals/AnimalCard";
import { getAllAnimals } from "@/lib/api";

const page = async () => {
    
	const animals = await getAllAnimals()
	console.log("All Animals: ", animals);

	return (
		<main className='bg-base-200'>
			
			<section className="py-12">
				<div className="container mx-auto">
					<div className="px-4 py-2 font-medium">
						<h3 className="text-purple-500">All Animals</h3>
					</div>
					<div className="grid grid-cols-1 gap-4 space-y-5">
						{
							animals.length > 0 ? animals.map(animal => {
								return (
									<AnimalCard key={animal.id} animal={animal} />
								)
							}) : <h3 className="text-3xl font-semibold text-red-400">No news found!</h3>
						}
					</div>
				</div>
			</section>
			
		</main>
	);
};

export default page;