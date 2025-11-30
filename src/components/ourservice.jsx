function ourservice(){
const services = [
    { title: "Tyre Installation", desc: "Professional tyre installation with precision alignment" },
    { title: "Tyre Repair", desc: "Quick and reliable repair for punctures and damage" },
    { title: "Wheel Balancing", desc: "Ensure smooth driving with expert wheel balancing" },
    { title: "Tyre Rotation", desc: "Extend tyre life through regular rotation services" },   
    { title: "Alignment Check", desc: "Maintain optimal vehicle performance with alignment" },
    { title: "Tyre Replacement", desc: "Wide selection of quality tyres for all vehicles" },
    { title: "Flat Tyre Service", desc: "Emergency roadside assistance for flat tyres" },
    { title: "Tyre Pressure Check", desc: "Regular maintenance checks to ensure safety" },
    { title: "Off-Road Tyres", desc: "Specialized tyres for all terrain vehicles" }
];

return (
    <div className="py-12 bg-gray-50">
        <div className="max-w-6xl mx-auto px-4">
            <h2 className="text-4xl font-bold text-center mb-12 text-gray-900">Our Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service, index) => (
                    <div key={index} className="bg-white rounded-lg shadow-md p-6 hover:shadow-lg transition">
                        <h3 className="text-xl font-semibold text-gray-800 mb-3">{service.title}</h3>
                        <p className="text-gray-600">{service.desc}</p>
                    </div>
                ))}
            </div>
        </div>
    </div>
);
}

export default ourservice