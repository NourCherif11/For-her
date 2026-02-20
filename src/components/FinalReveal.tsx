import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import './FinalReveal.css';

interface FinalRevealProps {
    isVisible: boolean;
}

interface ConfettiHeart {
    id: number;
    left: number;
    size: number;
    delay: number;
    duration: number;
    rotation: number;
}

const generateHearts = (): ConfettiHeart[] => {
    const hearts: ConfettiHeart[] = [];
    for (let i = 0; i < 50; i++) {
        hearts.push({
            id: i,
            left: Math.random() * 100,
            size: 10 + Math.random() * 20,
            delay: Math.random() * 3,
            duration: 4 + Math.random() * 4,
            rotation: Math.random() * 360
        });
    }
    return hearts;
};

const ToBeContinuedButton = () => {
    const [phase, setPhase] = useState<'button' | 'first' | 'second'>('button');

    const handleClick = () => {
        setPhase('first');
        setTimeout(() => {
            setPhase('second');
        }, 4000);
    };

    return (
        <motion.div
            className="to-be-continued-container"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 5 }}
        >
            <AnimatePresence mode="wait">
                {phase === 'button' && (
                    <motion.button
                        key="button"
                        className="to-be-continued-button"
                        onClick={handleClick}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        exit={{ opacity: 0, scale: 0.8, y: -20 }}
                        transition={{ duration: 0.5 }}
                    >
                        To be continued... 💕
                    </motion.button>
                )}
                {phase === 'first' && (
                    <motion.p
                        key="first-reveal"
                        className="revealed-message"
                        initial={{ opacity: 0, scale: 0.5, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: -20, filter: "blur(8px)" }}
                        transition={{ 
                            duration: 0.8, 
                            type: "spring",
                            stiffness: 100,
                            damping: 10,
                            exit: { duration: 0.6, ease: "easeInOut" }
                        }}
                    >
                        I want to call you mine not quietly in my head but for real.
                    </motion.p>
                )}
                {phase === 'second' && (
                    <motion.p
                        key="second-reveal"
                        className="revealed-message"
                        initial={{ opacity: 0, scale: 0.5, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ 
                            duration: 0.8, 
                            type: "spring",
                            stiffness: 100,
                            damping: 10
                        }}
                    >
                        I want this to be official not because of a label but because you matter to me.
                    </motion.p>
                )}
            </AnimatePresence>
        </motion.div>
    );
};

const FinalReveal = ({ isVisible }: FinalRevealProps) => {
    const [confettiHearts] = useState<ConfettiHeart[]>(() => generateHearts());

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="final-reveal-overlay"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                >
                    {/* Dark overlay */}
                    <motion.div
                        className="dark-overlay"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.85 }}
                        transition={{ duration: 2 }}
                    />

                    {/* Heart rain */}
                    <div className="heart-rain">
                        {confettiHearts.map((heart) => (
                            <motion.div
                                key={heart.id}
                                className="rain-heart"
                                style={{
                                    left: `${heart.left}%`,
                                    fontSize: `${heart.size}px`,
                                }}
                                initial={{
                                    y: -100,
                                    opacity: 0,
                                    rotate: heart.rotation
                                }}
                                animate={{
                                    y: '110vh',
                                    opacity: [0, 1, 1, 0],
                                    rotate: heart.rotation + 360
                                }}
                                transition={{
                                    duration: heart.duration,
                                    delay: heart.delay + 2,
                                    ease: "linear"
                                }}
                            >
                                ♥
                            </motion.div>
                        ))}
                    </div>

                    {/* Final message */}
                    <motion.div
                        className="final-message-container"
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1.5, delay: 1.5 }}
                    >
                        <motion.p
                            className="final-message-line"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 2 }}
                        >
                            You found them all...
                        </motion.p>
                        <motion.p
                            className="final-message-line"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1, delay: 3.5 }}
                        >
                            Thanks for sharing these moments with me.
                        </motion.p>
                        <ToBeContinuedButton />
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};

export default FinalReveal;
