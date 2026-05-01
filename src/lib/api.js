import animals from "@/data/animals.json";


export async function getAllAnimals() {
    const data = animals;
    return data;
}