export default function HeroSection() {
    return (
        <section className="py-24">
            {/* ✅ Matches page width & centers content */}
            <div className="max-w-4xl mx-auto px-6">
                <div className="bg-black/80 w-full p-12 shadow-xl text-center border border-pink-200/40 rounded-xl">
                    <h1 className="text-5xl font-bold mb-4 text-pink-200 drop-shadow-md">
                        Hi! I'm Abigail
                    </h1>
                    <p className="text-pink-100/80 text-lg leading-relaxed">
                        I craft multimedia content with a focus on animation, video editing,
                        and design. Browse my work and services below.
                    </p>
                </div>
            </div>
        </section>
    );
}



