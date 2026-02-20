import { useState, useCallback, useEffect, useRef, useMemo } from 'react';
import { AnimatePresence } from 'framer-motion';
import './App.css';
import Room from './components/Room';
import MemoryCard from './components/MemoryCard';
import MemoryChoice from './components/MemoryChoice';
import LockedMemoryReveal from './components/LockedMemoryReveal';
import FloatingHearts from './components/FloatingHearts';
// import SparkleCursor from './components/SparkleCursor';
import SplashCursor from './components/SplashCursor';
import FinalReveal from './components/FinalReveal';
import { memories } from './data/memories';
import type { Memory } from './data/memories';

function App() {
  const [opened, setOpened] = useState<string[]>([]);
  const [activeMemory, setActiveMemory] = useState<Memory | null>(null);
  const [showFinalReveal, setShowFinalReveal] = useState(false);
  const [showMemoryChoice, setShowMemoryChoice] = useState(false);
  const [showLockedReveal, setShowLockedReveal] = useState(false);
  const totalMemories = memories.length;
  const audioRef = useRef<HTMLAudioElement | null>(null);

  /**
   * Calculate the number of non-locked memories.
   * Used to determine when the locked memory should be unlocked.
   */
  const nonLockedMemories = useMemo(() => {
    return memories.filter(m => !m.isLocked);
  }, []);

  /**
   * Check if all non-locked memories have been discovered.
   * When true, the locked memory becomes clickable.
   */
  const isLockedMemoryUnlocked = useMemo(() => {
    return nonLockedMemories.every(m => opened.includes(m.id));
  }, [nonLockedMemories, opened]);

  // Initialize background music
  useEffect(() => {
    audioRef.current = new Audio('/assets/mehro - chance with you (Official Video).mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = 0.4;
    
    // Attempt to play on first user interaction
    const playMusic = () => {
      if (audioRef.current) {
        audioRef.current.play().catch(() => {
          // Autoplay blocked, will try again on next interaction
        });
      }
      document.removeEventListener('click', playMusic);
    };
    
    document.addEventListener('click', playMusic);
    
    return () => {
      document.removeEventListener('click', playMusic);
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  // Debug: Check if cursor.cur is being loaded and applied
  useEffect(() => {
    const testImg = new window.Image();
    testImg.onload = () => {
      console.log('Custom cursor.cur loaded successfully:', testImg.src);
    };
    testImg.onerror = () => {
      console.error('Custom cursor.cur failed to load:', testImg.src);
    };
    testImg.src = '/assets/cursor.cur';
    // Log computed cursor style
    setTimeout(() => {
      const htmlCursor = window.getComputedStyle(document.documentElement).cursor;
      const bodyCursor = window.getComputedStyle(document.body).cursor;
      console.log('Computed cursor for <html>:', htmlCursor);
      console.log('Computed cursor for <body>:', bodyCursor);
    }, 1000);
  }, []);

  // Handle object click
  const handleObjectClick = useCallback((memory: Memory) => {
    // Check if this is the special memory_choice
    if (memory.isSpecial && memory.id === 'memory_choice') {
      setShowMemoryChoice(true);
      return;
    }

    setActiveMemory(memory);

    // Add to opened list if not already included
    setOpened((prev) => {
      if (prev.includes(memory.id)) {
        return prev;
      }
      return [...prev, memory.id];
    });
  }, []);

  // Handle close memory card
  const handleCloseMemory = useCallback(() => {
    setActiveMemory(null);
    
    // Check if all memories discovered and trigger final reveal
    if (opened.length === totalMemories && !showFinalReveal) {
      setTimeout(() => {
        setShowFinalReveal(true);
      }, 300);
    }
  }, [opened.length, totalMemories, showFinalReveal]);

  // Handle memory choice completion
  const handleMemoryChoiceComplete = useCallback(() => {
    setShowMemoryChoice(false);
    // Mark memory_choice as discovered
    setOpened((prev) => {
      if (prev.includes('memory_choice')) {
        return prev;
      }
      const newOpened = [...prev, 'memory_choice'];
      // Check if all memories discovered after adding
      if (newOpened.length === totalMemories && !showFinalReveal) {
        setTimeout(() => {
          setShowFinalReveal(true);
        }, 300);
      }
      return newOpened;
    });
  }, [totalMemories, showFinalReveal]);

  /**
   * Handler for clicking the locked memory when it's unlocked.
   * Triggers the cinematic reveal sequence.
   */
  const handleLockedMemoryClick = useCallback((memory: Memory) => {
    setShowLockedReveal(true);
  }, []);

  /**
   * Handler for completing the locked memory reveal.
   * Marks the memory as discovered and triggers final reveal if all done.
   */
  const handleLockedRevealComplete = useCallback(() => {
    setShowLockedReveal(false);
    // Mark the locked memory as discovered
    setOpened((prev) => {
      const lockedMemory = memories.find(m => m.isLocked);
      if (lockedMemory && !prev.includes(lockedMemory.id)) {
        const newOpened = [...prev, lockedMemory.id];
        // Check if all memories discovered after adding
        if (newOpened.length === totalMemories && !showFinalReveal) {
          setTimeout(() => {
            setShowFinalReveal(true);
          }, 300);
        }
        return newOpened;
      }
      return prev;
    });
  }, [totalMemories, showFinalReveal]);

  /**
   * Determines the background stage based on number of unlocked memories.
   * Stages:
   * - 0: Deep night (0-1 memories)
   * - 1: Slightly lighter sky (2-3 memories)
   * - 2: Soft purple tint (4-5 memories)
   * - 3: Early dawn gradient (all memories unlocked)
   * @returns The background stage number (0-3)
   */
  const getBackgroundStage = useCallback((): number => {
    const memoryCount = opened.length;
    
    if (memoryCount >= totalMemories) {
      return 3; // All memories unlocked - dawn gradient
    } else if (memoryCount >= 4) {
      return 2; // 4-5 memories - soft purple tint
    } else if (memoryCount >= 2) {
      return 1; // 2-3 memories - lighter sky
    }
    return 0; // 0-1 memories - deep night
  }, [opened.length, totalMemories]);

  // Check if all memories are discovered - removed auto trigger
  // Final reveal only happens when last card is closed

  return (
    <div className={`app bg-stage-${getBackgroundStage()}`}>
      <SplashCursor />
      {/* Floating hearts background */}
      <FloatingHearts />

      {/* App title */}
      <h1 className="app-title">Click the Moments</h1>

      {/* Memory counter - shows non-locked count until locked memory appears */}
      <div className="memory-counter">
        Memories discovered: <span>{opened.filter(id => !memories.find(m => m.id === id)?.isLocked).length}</span> / {nonLockedMemories.length}
      </div>

      {/* Main room with clickable objects */}
      <Room
        memories={memories}
        opened={opened}
        onObjectClick={handleObjectClick}
        isLockedMemoryUnlocked={isLockedMemoryUnlocked}
        onLockedClick={handleLockedMemoryClick}
      />

      {/* Hint text */}
      {opened.length === 0 && (
        <p className="hint-text">✨ Click on the objects to discover our memories ✨</p>
      )}

      {/* Memory card modal */}
      <AnimatePresence>
        {activeMemory && !showFinalReveal && (
          <MemoryCard
            memory={activeMemory}
            onClose={handleCloseMemory}
          />
        )}
      </AnimatePresence>

      {/* Final reveal sequence */}
      <FinalReveal isVisible={showFinalReveal} />

      {/* Memory Choice special interaction */}
      <MemoryChoice 
        isVisible={showMemoryChoice} 
        onComplete={handleMemoryChoiceComplete} 
      />

      {/* Locked Memory cinematic reveal */}
      <LockedMemoryReveal
        isVisible={showLockedReveal}
        onComplete={handleLockedRevealComplete}
      />
    </div>
  );
}

export default App;
