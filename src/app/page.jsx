import AnimalCard from "@/components/animals/AnimalCard";
import { getAllAnimals } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";


export default async function Home() {

	const animals = await getAllAnimals()
	console.log("All Animals: ", animals);

	return (
		<main className='bg-base-200'>

			<div className="hero bg-base-100 py-10">
				<div className="hero-content flex-col lg:flex-row-reverse">
					<Image
						src="https://plus.unsplash.com/premium_photo-1664297584153-1e4382c9eb59"
						alt="Hero-Image"
						width={300}
						height={200}
						className='max-w-sm rounded-lg shadow-2xl'
					/>
					<div>
						<h1 className="text-5xl font-bold">Find Your Perfect Qurbani Animal</h1>
						<p className="py-6">
							সহজেই আপনার কুরবানির পশু বুক করুন
						</p>
						<Link href={'/animals'} >
							<button className="btn bg-purple-500 text-white">See All Animal</button>
						</Link>
					</div>
				</div>
			</div>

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
}