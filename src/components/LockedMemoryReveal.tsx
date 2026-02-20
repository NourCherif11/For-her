import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import './LockedMemoryReveal.css';

interface LockedMemoryRevealProps {
    isVisible: boolean;
    onComplete: () => void;
}

/**
 * Cinematic reveal sequence for the locked memory.
 * Displays a timed sequence of text with fade transitions.
 * Music continues playing throughout.
 */
const LockedMemoryReveal = ({ isVisible, onComplete }: LockedMemoryRevealProps) => {
    // Phase tracks which text is currently displayed
    // 0: Initial black screen (3s pause)
    // 1: "This one isn't a memory." (3s)
    // 2: "It's a decision." (3s)
    // 3: Final text
    const [phase, setPhase] = useState(0);

    // Reset phase when becoming visible
    useEffect(() => {
        if (isVisible) {
            setPhase(0);

            // Phase 0 -> 1: After 3 seconds of black screen
            const timer1 = setTimeout(() => {
                setPhase(1);
            }, 3000);

            // Phase 1 -> 2: After 3 more seconds
            const timer2 = setTimeout(() => {
                setPhase(2);
            }, 6000);

            // Phase 2 -> 3: After 3 more seconds
            const timer3 = setTimeout(() => {
                setPhase(3);
            }, 9000);

            return () => {
                clearTimeout(timer1);
                clearTimeout(timer2);
                clearTimeout(timer3);
            };
        }
    }, [isVisible]);

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="locked-reveal-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
            >
                <div className="locked-reveal-content">
                    <AnimatePresence mode="wait">
                        {phase === 1 && (
                            <motion.p
                                key="phase1"
                                className="reveal-line"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1 }}
                            >
                                This one isn't a memory.
                            </motion.p>
                        )}

                        {phase === 2 && (
                            <motion.p
                                key="phase2"
                                className="reveal-line"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 1 }}
                            >
                                It's a decision.
                            </motion.p>
                        )}

                        {phase === 3 && (
                            <motion.div
                                key="phase3"
                                className="final-reveal-block"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 1.2 }}
                            >
                                <motion.p
                                    className="reveal-line final-line"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 1, delay: 0.5 }}
                                >
                                    I choose you.
                                </motion.p>
                                <motion.p
                                    className="reveal-line final-sub"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 1, delay: 1.5 }}
                                >
                                    Not because I have to.
                                </motion.p>
                                <motion.p
                                    className="reveal-line final-sub"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 1, delay: 2.5 }}
                                >
                                    Because every day, I want to.
                                </motion.p>

                                <motion.button
                                    className="decision-continue-btn"
                                    onClick={onComplete}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 4, duration: 0.8 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    ♡
                                </motion.button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </AnimatePresence>
    );
};

export default LockedMemoryReveal;
