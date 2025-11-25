import Image from "next/image";

interface CardProps {
    name?: string;
    description?: string;
    image?: string;
    video?: string;
}

export default function Card({ name, description, image, video }: CardProps) {
    return (
        <div className="relative rounded-xl overflow-hidden shadow-lg border-4 border-pink-200 transition transform hover:scale-105 hover:brightness-110">
            {image && (
                <Image
                    src={image}
                    alt={name || "Artwork"}
                    width={500}
                    height={300}
                    className="w-full h-64 object-cover rounded-xl"
                />
            )}
            {video && (
                <video
                    src={video}
                    controls
                    className="w-full h-64 rounded-xl object-cover"
                />
            )}
            {name && <h3 className="text-pink-200 text-lg font-bold mt-2 px-2">{name}</h3>}
            {description && <p className="text-pink-100/80 px-2">{description}</p>}
        </div>
    );
}
