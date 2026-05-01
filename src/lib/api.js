import animals from "@/data/animals.json";


export async function getAllAnimals() {
    const data = animals;
    return data;
}

export async function getAnimalById(id) {

    if (!id) return null;

    const numericId = parseInt(id);

    return animals.find(
        (animal) => animal.id === numericId
    );
}