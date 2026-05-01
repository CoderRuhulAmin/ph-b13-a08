import AnimalCard from "@/components/animals/AnimalCard";
import { getAllAnimals } from "@/lib/api";

const page = async () => {

	const animals = await getAllAnimals()
	console.log("All Animals: ", animals);

	return (
		<main className='bg-base-200'>
			
			<section className="py-12">
				<div className="container mx-auto">
					<h1 className="text-3xl font-bold text-purple-500 mb-5">All Animals</h1>

					<select className="select select-bordered mb-5">
						<option>Sort by Price</option>
						<option>Low to High</option>
						<option>High to Low</option>
					</select>

					<div className="grid md:grid-cols-3 gap-5">
						{
							animals.length > 0 ? animals.map(animal => {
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

export default page;