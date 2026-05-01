import AnimalCard from "@/components/animals/AnimalCard";
import Featured from "@/components/homepage/Featured";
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

			<Hero />
			<Featured animals={animals} />
			<QurbaniTrips />
			<TopBreeds />

		</main>
	);
}