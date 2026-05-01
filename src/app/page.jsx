import AnimalCard from "@/components/animals/AnimalCard";
import { getAllAnimals } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";


export default async function Home() {

	return (
		<main className='bg-base-200'>
			<div className="hero bg-base-100 min-h-screen">
				<div className="hero-content flex-col lg:flex-row-reverse">
					<Image
						src="https://plus.unsplash.com/premium_photo-1664297584153-1e4382c9eb59"
						alt="Hero-Image"
						width={300}
						height={200}
						className='max-w-sm rounded-lg shadow-2xl'
					/>
					<div>
						<h1 className="text-5xl font-bold">Buy Healthy Qurbani Animals Online – Fast, Safe & Trusted</h1>
						<p className="py-6">
							Book your preferred cow, goat, or sheep from verified farms across Bangladesh. Get transparent pricing, live photos, and doorstep delivery for Eid-ul-Adha.
						</p>
						<Link href={'/animals'} >
							<button className="btn bg-purple-500 text-white">See All Animal</button>
						</Link>
					</div>
				</div>
			</div>

		</main>
	);
}