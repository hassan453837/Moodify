import { motion } from "framer-motion";

type Mood = "happy" | "sad" | "angry" | "fearful" | "surprised" | "neutral" | null;

interface MoodMascotProps {
  mood: Mood;
  className?: string;
}

export function MoodMascot({ mood, className = "" }: MoodMascotProps) {
  const getColors = () => {
    switch (mood) {
      case "happy": return "text-[hsl(var(--mood-happy))] bg-[hsl(var(--mood-happy))]/20";
      case "sad": return "text-[hsl(var(--mood-sad))] bg-[hsl(var(--mood-sad))]/20";
      case "angry": return "text-[hsl(var(--mood-angry))] bg-[hsl(var(--mood-angry))]/20";
      case "fearful": return "text-[hsl(var(--mood-fearful))] bg-[hsl(var(--mood-fearful))]/20";
      case "surprised": return "text-[hsl(var(--mood-surprised))] bg-[hsl(var(--mood-surprised))]/20";
      default: return "text-[hsl(var(--mood-neutral))] bg-[hsl(var(--mood-neutral))]/20";
    }
  };

  const getExpression = () => {
    switch (mood) {
      case "happy":
        return (
          <>
            <path d="M7 10h.01M17 10h.01" strokeWidth="3" strokeLinecap="round" />
            <path d="M8 15a4 4 0 008 0" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case "sad":
        return (
          <>
            <path d="M7 11h.01M17 11h.01" strokeWidth="3" strokeLinecap="round" />
            <path d="M8 16a4 4 0 018 0" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case "angry":
        return (
          <>
            <path d="M6 9l2 2M16 11l2-2" strokeWidth="2" strokeLinecap="round" />
            <path d="M8 16h8" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      case "surprised":
        return (
          <>
            <path d="M7 9h.01M17 9h.01" strokeWidth="3" strokeLinecap="round" />
            <circle cx="12" cy="15" r="2" strokeWidth="2" />
          </>
        );
      case "fearful":
        return (
          <>
            <path d="M7 9h.01M17 9h.01" strokeWidth="3" strokeLinecap="round" />
            <path d="M9 15l2 1 2-1" strokeWidth="2" strokeLinecap="round" />
          </>
        );
      default: // Neutral
        return (
          <>
            <path d="M7 10h.01M17 10h.01" strokeWidth="3" strokeLinecap="round" />
            <path d="M9 15h6" strokeWidth="2" strokeLinecap="round" />
          </>
        );
    }
  };

  return (
    <motion.div
      className={`relative w-32 h-32 rounded-full flex items-center justify-center border-4 border-current ${getColors()} ${className}`}
      animate={{
        scale: [1, 1.05, 1],
        rotate: [0, 2, -2, 0],
      }}
      transition={{
        duration: 4,
        ease: "easeInOut",
        repeat: Infinity,
      }}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        className="w-20 h-20"
      >
        <motion.g
          key={mood || "neutral"}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
        >
          {getExpression()}
        </motion.g>
      </svg>
      
      {/* Blush cheeks */}
      {mood === "happy" && (
        <>
          <motion.div className="absolute left-4 top-14 w-4 h-2 bg-red-400/30 rounded-full" />
          <motion.div className="absolute right-4 top-14 w-4 h-2 bg-red-400/30 rounded-full" />
        </>
      )}
    </motion.div>
  );
}
