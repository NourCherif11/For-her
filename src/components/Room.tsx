import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import type { Memory } from '../data/memories';

interface RoomProps {
    memories: Memory[];
    opened: string[];
    onObjectClick: (memory: Memory) => void;
    isLockedMemoryUnlocked: boolean; // Whether locked memories can now be clicked
    onLockedClick: (memory: Memory) => void; // Handler for clicking locked memory when unlocked
}

const Room = ({ memories, opened, onObjectClick, isLockedMemoryUnlocked, onLockedClick }: RoomProps) => {
    // State for tracking which locked memory is shaking
    const [shakingId, setShakingId] = useState<string | null>(null);
    // State for showing "Not yet." message
    const [showNotYetId, setShowNotYetId] = useState<string | null>(null);

    /**
     * Handles click on a locked memory when it's still locked.
     * Triggers a gentle shake animation and shows "Not yet." message.
     */
    const handleLockedClick = (memory: Memory) => {
        if (shakingId) return; // Prevent multiple shakes

        setShakingId(memory.id);
        setShowNotYetId(memory.id);

        // Clear shake after animation completes
        setTimeout(() => {
            setShakingId(null);
        }, 500);

        // Hide message after delay
        setTimeout(() => {
            setShowNotYetId(null);
        }, 2000);
    };

    // Find the locked memory for special rendering
    const lockedMemory = memories.find(m => m.isLocked);

    return (
        <div className="room">
            {/* Regular memories - fade out when locked memory is unlocked */}
            {memories.filter(m => !m.isLocked).map((memory) => {
                const isOpened = opened.includes(memory.id);

                return (
                    <motion.div
                        key={memory.id}
                        className={`clickable-object ${isOpened ? 'discovered' : ''}`}
                        style={{
                            top: memory.position.top,
                            left: memory.position.left,
                        }}
                        onClick={() => onObjectClick(memory)}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.95 }}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ 
                            opacity: isLockedMemoryUnlocked ? 0 : 1, 
                            y: 0,
                            scale: isLockedMemoryUnlocked ? 0.8 : 1
                        }}
                        transition={{
                            duration: isLockedMemoryUnlocked ? 1.5 : 0.5,
                            delay: isLockedMemoryUnlocked ? 0 : memories.indexOf(memory) * 0.15,
                            type: "spring",
                            stiffness: 100
                        }}
                    >
                        <img
                            src={memory.image}
                            alt={memory.title}
                            draggable={false}
                        />
                        {isOpened && !isLockedMemoryUnlocked && (
                            <motion.div
                                className="discovered-glow"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ duration: 0.3 }}
                            />
                        )}
                    </motion.div>
                );
            })}

            {/* Locked memory - appears centered with glow when all others are discovered */}
            <AnimatePresence>
                {isLockedMemoryUnlocked && lockedMemory && (
                    <motion.div
                        key="final-milestone"
                        className="clickable-object final-milestone"
                        style={{
                            top: '50%',
                            left: '50%',
                        }}
                        onClick={() => onLockedClick(lockedMemory)}
                        initial={{ opacity: 0, scale: 0.3 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.5 }}
                        transition={{
                            duration: 1.2,
                            delay: 1.5, // Wait for other icons to fade
                            type: "spring",
                            stiffness: 60,
                            damping: 12
                        }}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                    >
                        <motion.div 
                            className="final-milestone-glow"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 2, duration: 1 }}
                        />
                        <img
                            src={lockedMemory.image}
                            alt={lockedMemory.title}
                            draggable={false}
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Room;
