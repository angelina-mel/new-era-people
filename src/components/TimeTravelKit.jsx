import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Smartphone, Pill, Flashlight, AlertTriangle } from 'lucide-react';

const options = [
    {
        id: 'smartphone',
        label: 'Սմարթֆոն',
        icon: Smartphone,
        result: 'Անօգուտ է առանց ինտերնետի և հոսանքի։',
        color: 'text-gray-400'
    },
    {
        id: 'antibiotics',
        label: 'Հակաբիոտիկ',
        icon: Pill,
        result: 'Դուք կփրկեք միլիոնավոր կյանքեր։ Իսկական հրաշք։',
        color: 'text-emerald-400'
    },
    {
        id: 'flashlight',
        label: 'Լապտեր',
        icon: Flashlight,
        result: 'Ամենավառ լույսը գիշերային քաղաքում։ Կախարդանք։',
        color: 'text-amber-400'
    }
];

const TimeTravelKit = () => {
    const [selected, setSelected] = useState(null);

    return (
        <section className="py-24 px-4 bg-gradient-to-b from-[#0a0a0a] to-[#1a1005] text-center border-t border-white/10 relative overflow-hidden">

            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-amber-900/20 blur-[100px] rounded-full pointer-events-none" />

            <div className="relative z-10 max-w-4xl mx-auto">
                <h2 className="text-4xl md:text-5xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-600 mb-6">
                    ԺԱՄԱՆԱԿԻ ՃԱՄՓՈՐԴ
                </h2>

                <p className="text-xl text-gray-400 font-sans mb-12">
                    Ի՞նչ կվերցնեիք 1850 թվականին։
                </p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                    {options.map((option) => {
                        const Icon = option.icon;
                        const isSelected = selected?.id === option.id;

                        return (
                            <motion.button
                                key={option.id}
                                onClick={() => setSelected(option)}
                                whileHover={{ scale: 1.05, y: -5 }}
                                whileTap={{ scale: 0.95 }}
                                className={`
                  p-8 rounded-2xl border transition-all duration-300 flex flex-col items-center gap-4 group
                  ${isSelected
                                        ? 'bg-amber-900/30 border-amber-500 shadow-[0_0_30px_rgba(245,158,11,0.3)]'
                                        : 'bg-white/5 border-white/10 hover:border-amber-500/50 hover:bg-white/10'}
                `}
                            >
                                <div className={`p-4 rounded-full bg-black/50 ${isSelected ? 'text-amber-400' : 'text-gray-400 group-hover:text-amber-200'}`}>
                                    <Icon size={40} />
                                </div>
                                <span className={`font-sans font-bold text-lg tracking-wide ${isSelected ? 'text-white' : 'text-gray-300'}`}>
                                    {option.label}
                                </span>
                            </motion.button>
                        );
                    })}
                </div>

                <AnimatePresence mode="wait">
                    {selected && (
                        <motion.div
                            key={selected.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="glass-card p-8 inline-block max-w-2xl mx-auto border-amber-500/30"
                        >
                            <div className="flex items-center justify-center gap-3 mb-2 text-amber-500">
                                <AlertTriangle size={24} />
                                <span className="uppercase tracking-widest text-sm font-bold">Արդյունք</span>
                            </div>
                            <p className={`text-2xl font-serif ${selected.color}`}>
                                {selected.result}
                            </p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

        </section>
    );
};

export default TimeTravelKit;
