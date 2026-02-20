import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import './MemoryChoice.css';

interface MemoryChoiceProps {
    isVisible: boolean;
    onComplete: () => void;
}

const MemoryChoice = ({ isVisible, onComplete }: MemoryChoiceProps) => {
    const [phase, setPhase] = useState<'question' | 'reveal' | 'done'>('question');
    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    const options = [
        'your smile',
        'your looks',
        'your kindness',
        'something else'
    ];

    const handleOptionClick = (option: string) => {
        setSelectedOption(option);
        // Fade out buttons and show reveal after 900ms
        setTimeout(() => {
            setPhase('reveal');
        }, 900);
    };

    const handleContinue = () => {
        setPhase('done');
        onComplete();
    };

    // Reset state when becoming visible again
    if (!isVisible && phase !== 'question') {
        setPhase('question');
        setSelectedOption(null);
    }

    if (!isVisible) return null;

    return (
        <AnimatePresence>
            <motion.div
                className="memory-choice-overlay"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
            >
                <motion.div
                    className="memory-choice-container"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: 'easeOut' }}
                >
                    <AnimatePresence mode="wait">
                        {phase === 'question' && (
                            <motion.div
                                key="question"
                                className="choice-content"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.4 }}
                            >
                                <motion.h2
                                    className="choice-question"
                                    initial={{ opacity: 0, y: -20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.2, duration: 0.5 }}
                                >
                                    What do you think I like most about you?
                                </motion.h2>

                                <div className="choice-buttons">
                                    {options.map((option, index) => (
                                        <motion.button
                                            key={option}
                                            className={`choice-button ${selectedOption === option ? 'selected' : ''} ${selectedOption && selectedOption !== option ? 'fading' : ''}`}
                                            onClick={() => handleOptionClick(option)}
                                            disabled={selectedOption !== null}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ 
                                                opacity: selectedOption && selectedOption !== option ? 0 : 1, 
                                                y: 0 
                                            }}
                                            transition={{ 
                                                delay: selectedOption ? 0 : 0.3 + index * 0.1, 
                                                duration: selectedOption ? 0.4 : 0.4 
                                            }}
                                            whileHover={!selectedOption ? { scale: 1.02 } : {}}
                                            whileTap={!selectedOption ? { scale: 0.98 } : {}}
                                        >
                                            {option}
                                        </motion.button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {phase === 'reveal' && (
                            <motion.div
                                key="reveal"
                                className="reveal-content"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.6, delay: 0.2 }}
                            >
                                <motion.p
                                    className="reveal-text"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.3 }}
                                >
                                    No.
                                </motion.p>
                                <motion.p
                                    className="reveal-text reveal-main"
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.6, delay: 0.8 }}
                                >
                                    It's the way you make ordinary days feel important.
                                </motion.p>

                                <motion.button
                                    className="continue-button"
                                    onClick={handleContinue}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{ delay: 1.8, duration: 0.5 }}
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                >
                                    continue
                                </motion.button>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default MemoryChoice;
