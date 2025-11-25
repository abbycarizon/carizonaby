"use client";

import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import Card from "./components/Card";
import ServicesSection from "./components/ServicesSection";
import Footer from "./components/Footer";

export default function Home() {
    const previewProjects = [
        { image: "/angle-1.png", name: "3D Render", description: "A rendered 3D art model." },
        { image: "/dining.png", name: "3D Render 2", description: "3D environment render." },
        { image: "/cheezy.png", name: "3D Render 3", description: "Complete 3D scene render." }
    ];

    return (
        <div
            className="min-h-screen font-poppins text-pink-200 relative"
            style={{
                backgroundImage:
                    "url('https://i.pinimg.com/1200x/18/0f/37/180f37f9d241985c23cee550893ea4ec.jpg')",
                backgroundSize: "cover",
                backgroundPosition: "center",
            }}
        >
            <div className="bg-black/80 min-h-screen w-full">
                <Navbar />

                {/* ✅ Centered main layout wrapper */}
                <main className="max-w-6xl mx-auto px-4 flex flex-col gap-20">
                    <HeroSection />

                    <section className="py-16">
                        <h2 className="text-center text-4xl font-bold text-pink-300 mb-12 drop-shadow-lg">
                            Featured Works
                        </h2>

                        {/* Cards Grid - already centered because of wrapper */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {previewProjects.map((project, index) => (
                                <Card
                                    key={index}
                                    name={project.name}
                                    description={project.description}
                                    image={project.image}
                                />
                            ))}
                        </div>
                    </section>

                    <ServicesSection />
                </main>

                <Footer />
            </div>
        </div>
    );
}


