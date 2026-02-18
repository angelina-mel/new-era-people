import { motion, AnimatePresence } from 'framer-motion';
import { Crown, Zap, Building2, Camera, BookOpen, Coffee, Scissors, Users } from 'lucide-react';
import { useState } from 'react';

const icons = {
    Crown,
    Zap,
    Building2,
    Camera,
    BookOpen,
    Coffee,
    Scissors,
    Users
};

const ContentCard = ({ data, index }) => {
    const isEven = index % 2 === 0;
    const Icon = icons[data.icon] || BookOpen;
    const [showHighlight, setShowHighlight] = useState(false);
    const [imgError, setImgError] = useState(false);

    return (
        <section className="min-h-screen flex items-center justify-center py-20 px-4 md:px-12">
            <div className={`flex flex-col md:flex-row items-center gap-12 max-w-7xl mx-auto w-full ${isEven ? '' : 'md:flex-row-reverse'}`}>

                {/* Image Container (Sepia Portrait) */}
                <motion.div
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    viewport={{ once: true, margin: "-100px" }}
                    className="w-full md:w-1/2 aspect-[3/4] relative group"
                >
                    <div className="relative w-full h-80 md:h-full overflow-hidden rounded-2xl border border-white/10 shadow-2xl group bg-neutral-900">
                        {/* 1. The Gradient Background (Always visible as base) */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${data.color} opacity-60 group-hover:opacity-80 transition-opacity duration-700`} />

                        {/* 2. Large Icon Watermark (The primary visual now) */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
                            <Icon size={120} className="text-white/10 drop-shadow-lg group-hover:text-white/20 group-hover:scale-110 transition-all duration-700" />
                        </div>

                        {/* 3. Shine Effect (Optional polish for watermark look) */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-white/5 opacity-50 mix-blend-overlay" />
                    </div>
                </motion.div>

                {/* Text Container (Glass Card) */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    viewport={{ once: true }}
                    className="w-full md:w-1/2 glass-card p-8 md:p-12 relative"
                >
                    <div className="absolute -top-6 left-8 bg-black border border-amber-500/50 p-3 rounded-full shadow-lg">
                        <Icon className="text-amber-400" size={32} />
                    </div>

                    <span className="text-amber-500/80 tracking-widest text-sm font-sans uppercase mb-2 block mt-4">
                        {data.subtitle}
                    </span>

                    <h2 className="text-3xl md:text-5xl font-serif text-white mb-6 border-b border-white/10 pb-6">
                        {data.title}
                    </h2>

                    <p className="text-lg md:text-xl text-gray-300 font-sans leading-relaxed mb-8">
                        {data.text}
                    </p>

                    {/* Interactive Highlight */}
                    {data.highlight && (
                        <div className="relative">
                            <button
                                onClick={() => setShowHighlight(!showHighlight)}
                                onMouseEnter={() => setShowHighlight(true)}
                                onMouseLeave={() => setShowHighlight(false)}
                                className="text-amber-400 font-sans text-sm font-bold uppercase tracking-widest border border-amber-500/50 px-4 py-2 rounded hover:bg-amber-500/10 transition-colors flex items-center gap-2"
                            >
                                <Zap size={16} />
                                Գիտեի՞ք որ
                            </button>

                            <AnimatePresence>
                                {showHighlight && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10, height: 0 }}
                                        animate={{ opacity: 1, y: 0, height: 'auto' }}
                                        exit={{ opacity: 0, y: 10, height: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="mt-4 p-4 bg-amber-900/30 border border-amber-500/50 rounded-lg text-amber-100 italic font-serif">
                                            {data.highlight}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}

                </motion.div>

            </div>
        </section>
    );
};

export default ContentCard;
