import { motion } from 'framer-motion';
import { useState } from 'react';
import { Send, Zap, Camera, Flame, Gem } from 'lucide-react';

// Icon mapping based on interaction type
const IconMap = {
    pulse: Zap,
    morse: Send,
    xray: Camera,
    glow: Flame,
    confetti: Gem
};

const StorySection = ({ title, subtitle, text, theme, interaction, index }) => {
    const isEven = index % 2 === 0;
    const [isFlashing, setIsFlashing] = useState(false);
    const Icon = IconMap[interaction] || Zap;

    const handleInteraction = () => {
        if (interaction === 'morse') {
            // Trigger Flash
            setIsFlashing(true);
            setTimeout(() => setIsFlashing(false), 50);

            // Trigger Vibration (if supported)
            if (navigator.vibrate) {
                navigator.vibrate(200);
            }
        }
    };

    return (
        <section className="h-screen w-full snap-start flex flex-col md:flex-row bg-[var(--deep-black)] relative overflow-hidden group">

            {/* Global Flash Overlay (only valid for this section/component instance, but effective visual) */}
            {isFlashing && (
                <div className="absolute inset-0 bg-white z-50 pointer-events-none" />
            )}

            {/* Visual Side (Mobile: Background / Desktop: Split) */}
            <div
                className={`absolute inset-0 md:relative md:w-1/2 h-full ${isEven ? 'md:order-2' : 'md:order-1'} 
        bg-gradient-to-br ${theme} animate-gradient-xy transition-all duration-500
        ${interaction === 'xray' ? 'group-hover:filter group-hover:invert group-hover:hue-rotate-180 transition-all duration-700' : ''}`}
            >
                <div className="absolute inset-0 bg-black/60 md:bg-black/20 backdrop-blur-sm md:backdrop-blur-none flex items-center justify-center">
                    {/* Giant Icon as visual element */}
                    <Icon size={120} className="text-white/20" />
                </div>
            </div>

            {/* Content Side */}
            <div className={`relative z-10 w-full md:w-1/2 h-full flex flex-col justify-center p-8 md:p-20 ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="inline-block px-3 py-1 mb-4 text-xs font-bold tracking-widest text-white uppercase bg-white/10 rounded-full border border-white/20">
                        {subtitle}
                    </span>
                    <h2
                        className="text-5xl md:text-7xl font-bold mb-6 text-white leading-tight"
                    >
                        {title}
                    </h2>
                    <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light mb-8">
                        {text}
                    </p>

                    {interaction === 'morse' && (
                        <button
                            onClick={handleInteraction}
                            className="flex items-center gap-3 px-8 py-4 bg-white text-black font-bold text-lg rounded-full hover:bg-gray-200 active:scale-95 transition-all cursor-pointer"
                        >
                            <Send size={20} />
                            ՈՒՂԱՐԿԵԼ (SEND)
                        </button>
                    )}

                    {interaction === 'xray' && (
                        <div className="text-sm text-gray-500 flex items-center gap-2">
                            <Camera size={16} />
                            <span className="uppercase tracking-widest">Touch & Hold to Reveal Negative</span>
                        </div>
                    )}

                </motion.div>
            </div>

        </section>
    );
};

export default StorySection;
