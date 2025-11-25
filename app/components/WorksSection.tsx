"use client";

import Card from "./Card";

export default function WorksSection() {
    const projects = [
        { name: "3D Render 1", description: "High-quality 3D model render.", image: "/angle-1.png" },
        { name: "3D Render 2", description: "3D environment render.", image: "/dining.png" },
        { name: "3D Render 3", description: "Complete 3D scene render.", image: "/cheezy.png" },
        { name: "3D Render 4", description: "High-quality 3D model render using polycam.", image: "/dino.png" },
        { name: "3D Scene", description: "Complete 3D scene render.", image: "/scene-1.png" },
        { name: "3D Render 5", description: "High-quality 3D model render.", image: "/zed-kubo-3.png" },
        { name: "Animation Clip 2", description: "3D mask demo reel.", video: "/TIKI MASK.mp4" },
        { name: "Animation Clip 4", description: "Squirrel animation.", video: "/FINAL EXAM SQUIREL.MOV" },
        { name: "Animation Clip 5", description: "Lipsync animation.", video: "/MELAI LIPSYNC.MOV" },
    ];

    return (
        <section className="max-w-6xl mx-auto px-4">
            <h2 className="text-center text-4xl font-bold text-pink-300 mb-12 drop-shadow-lg">
                3D RENDERS • PHOTO & VIDEO EDITING • ANIMATIONS
            </h2>
            <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, index) => (
                    <Card
                        key={index}
                        name={project.name}
                        description={project.description}
                        image={project.image}
                        video={project.video}
                    />
                ))}
            </div>
        </section>
    );
}





