import AnimalCard from "@/components/animals/AnimalCard";
import Hero from "@/components/homepage/Hero";
import QurbaniTrips from "@/components/homepage/QurbaniTrips";
import TopBreeds from "@/components/homepage/TopBreeds";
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

			<Hero animals={animals} />
			<QurbaniTrips />
			<TopBreeds />

		</main>
	);
}