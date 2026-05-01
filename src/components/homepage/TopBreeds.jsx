
const breeds = [
    "Deshi Cow",
    "Sahiwal",
    "Friesian",
    "Beef Goat",
    "Black Bengal Goat",
    "Jersey Cow"
];

const TopBreeds = () => {
    return (
        <section className="py-12">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold mb-6">🏆 Top Breeds</h2>

                <div className="flex flex-wrap gap-3">
                    {breeds.map((breed, i) => (
                        <span
                            key={i}
                            className="badge badge-outline badge-lg p-4"
                        >
                            {breed}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TopBreeds;