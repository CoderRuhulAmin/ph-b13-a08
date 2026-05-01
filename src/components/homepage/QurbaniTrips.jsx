const tips = [
    {
        title: "Choose Healthy Animal",
        desc: "Check eyes, skin and movement before buying."
    },
    {
        title: "Check Weight Properly",
        desc: "Weight determines fair price of the animal."
    },
    {
        title: "Buy from Trusted Farm",
        desc: "Always verify seller reputation."
    }
];

const QurbaniTrips = () => {
    return (
        <section className="py-12">
            <div className="container mx-auto">
                <h2 className="text-3xl font-bold mb-6">🐑 Qurbani Tips</h2>

                <div className="grid md:grid-cols-3 gap-5">
                    {tips.map((tip, i) => (
                        <div key={i} className="card bg-base-100 shadow-md hover:shadow-xl transition">
                            <div className="card-body">
                                <h3 className="font-bold text-xl">{tip.title}</h3>
                                <p className="text-gray-500">{tip.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default QurbaniTrips;