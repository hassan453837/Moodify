import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Smile, Frown, Angry, Zap, Meh, Ghost } from "lucide-react";
import { Card } from "@/components/ui/card";

const moods = [
  { id: "happy", label: "Happy", icon: Smile, color: "bg-yellow-400", text: "text-yellow-900" },
  { id: "sad", label: "Sad", icon: Frown, color: "bg-blue-400", text: "text-blue-900" },
  { id: "angry", label: "Angry", icon: Angry, color: "bg-red-500", text: "text-red-50" },
  { id: "surprised", label: "Surprised", icon: Zap, color: "bg-orange-400", text: "text-orange-900" },
  { id: "fearful", label: "Fearful", icon: Ghost, color: "bg-purple-500", text: "text-purple-50" },
  { id: "neutral", label: "Neutral", icon: Meh, color: "bg-slate-400", text: "text-slate-900" },
];

export default function Manual() {
  const [, setLocation] = useLocation();

  const handleSelect = (moodId: string) => {
    localStorage.setItem("currentMood", moodId);
    setLocation("/playlist");
  };

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-display font-bold mb-4">Select Your Vibe</h1>
          <p className="text-muted-foreground text-lg">Pick the card that resonates with you right now.</p>
        </div>

        <motion.div 
          variants={container}
          initial="hidden"
          animate="show"
          className="grid grid-cols-2 md:grid-cols-3 gap-6"
        >
          {moods.map((mood) => (
            <motion.div key={mood.id} variants={item}>
              <Card 
                onClick={() => handleSelect(mood.id)}
                className={`
                  group relative overflow-hidden cursor-pointer h-64 border-none shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2
                  ${mood.color}
                `}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                
                <div className="h-full flex flex-col items-center justify-center p-6 relative z-10">
                  <div className={`
                    w-20 h-20 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 
                    group-hover:scale-110 transition-transform duration-300
                  `}>
                    <mood.icon className={`w-10 h-10 ${mood.text}`} />
                  </div>
                  
                  <h3 className={`text-2xl font-bold ${mood.text}`}>{mood.label}</h3>
                  <p className={`text-sm mt-2 opacity-70 ${mood.text}`}>Click to select</p>
                </div>

                {/* Decorative circles */}
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-black/5 rounded-full blur-2xl" />
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
