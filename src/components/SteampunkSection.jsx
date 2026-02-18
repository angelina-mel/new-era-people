import { motion } from 'framer-motion';

const SteampunkSection = ({
    themeGradient,
    title,
    text,
    FloatingElement,
    align = 'left'
}) => {
    return (
        <section className={`min-h-screen w-full relative flex items-center overflow-hidden`}>

            {/* Atmospheric Background */}
            <div
                className="absolute inset-0 z-0 bg-gradient-to-b opacity-80"
                style={{ backgroundImage: themeGradient }}
            />

            {/* Floating Background Element (The "Ghost" of the machine) */}
            <div className="absolute top-10 right-10 opacity-20 pointer-events-none mix-blend-overlay">
                {FloatingElement}
            </div>

            <div className="container mx-auto px-6 relative z-10 py-24">

                <div className={`flex flex-col ${align === 'right' ? 'md:items-end' : 'md:items-start'}`}>

                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                        className="glass-card max-w-2xl w-full"
                    >
                        <div className="flex items-center gap-4 mb-6 border-b border-[#b5a642]/30 pb-4">
                            <div className="text-[#FFD700] p-2 bg-black/50 rounded-full border border-[#b5a642]">
                                {/* Small iconic representation if needed, or just decoration */}
                                <div className="w-3 h-3 bg-[#FFD700] rounded-full animate-pulse" />
                            </div>
                            <h2 className="text-3xl md:text-5xl font-steampunk text-[#FFD700] tracking-widest drop-shadow-md">
                                {title}
                            </h2>
                        </div>

                        <p className="text-lg md:text-2xl font-content text-[#e0e0e0] leading-relaxed tracking-wide">
                            {text}
                        </p>
                    </motion.div>

                </div>

            </div>

            {/* Fog/Smoke Overlay */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-20 pointer-events-none" />

        </section>
    );
};

export default SteampunkSection;
