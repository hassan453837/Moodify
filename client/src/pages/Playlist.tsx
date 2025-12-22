import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Mic, SkipBack, SkipForward, Play, Pause, Volume2, Info } from "lucide-react";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { MoodMascot } from "@/components/MoodMascot";
import { useToast } from "@/hooks/use-toast";

// Playlist IDs mapping
const PLAYLISTS: Record<string, string> = {
  happy: "37i9dQZF1DXdPec7aLTmlC", // Happy Hits
  sad: "37i9dQZF1DX3YSRoSdA634", // Life Sucks
  angry: "37i9dQZF1DX3rxVfkutESI", // Walk Like A Badass
  fearful: "37i9dQZF1DWZqd5JICZI0u", // Peaceful Piano (Calming)
  surprised: "37i9dQZF1DX4sWSpwq3LiO", // Peaceful Piano
  neutral: "37i9dQZF1DX6VdMW310YC7", // Chill Hits
};

type Mood = keyof typeof PLAYLISTS;

export default function Playlist() {
  const [, setLocation] = useLocation();
  const [mood, setMood] = useState<Mood | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [volume, setVolume] = useState([80]);
  const { toast } = useToast();
  
  // Voice Command Setup
  const commands = [
    {
      command: ['play', 'start', 'resume'],
      callback: () => { setIsPlaying(true); toast({ title: "Playing music" }); }
    },
    {
      command: ['pause', 'stop', 'halt'],
      callback: () => { setIsPlaying(false); toast({ title: "Paused music" }); }
    },
    {
      command: ['next', 'skip', 'next song'],
      callback: () => toast({ title: "Skipping track (Simulated)" })
    },
    {
      command: ['previous', 'back', 'previous song'],
      callback: () => toast({ title: "Previous track (Simulated)" })
    },
    {
      command: ['volume up', 'louder'],
      callback: () => setVolume(v => [Math.min(100, v[0] + 10)])
    },
    {
      command: ['volume down', 'softer', 'quieter'],
      callback: () => setVolume(v => [Math.max(0, v[0] - 10)])
    }
  ];

  const { transcript, listening, browserSupportsSpeechRecognition } = useSpeechRecognition({ commands });

  useEffect(() => {
    const savedMood = localStorage.getItem("currentMood") as Mood;
    if (!savedMood || !PLAYLISTS[savedMood]) {
      setLocation("/manual");
    } else {
      setMood(savedMood);
    }
  }, [setLocation]);

  const toggleListening = () => {
    if (listening) {
      SpeechRecognition.stopListening();
    } else {
      SpeechRecognition.startListening({ continuous: true });
    }
  };

  if (!mood) return null;

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-6xl h-full">
        <div className="grid lg:grid-cols-12 gap-8 h-full">
          
          {/* Main Content Area */}
          <div className="lg:col-span-8 space-y-6">
            <div className="flex items-center justify-between mb-4">
              <h1 className="text-3xl font-bold font-display capitalize flex items-center gap-3">
                <span className={`w-3 h-3 rounded-full bg-[hsl(var(--mood-${mood}))]`} />
                {mood} Vibes
              </h1>
              <Button variant="outline" size="sm" onClick={() => setLocation("/manual")}>
                Change Mood
              </Button>
            </div>

            {/* Spotify Embed */}
            <Card className="overflow-hidden shadow-2xl rounded-2xl border-none bg-black aspect-video lg:aspect-auto lg:h-[600px] relative">
              {!isPlaying && (
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-10 flex items-center justify-center">
                  <Play className="w-20 h-20 text-white opacity-80" />
                </div>
              )}
              <iframe
                src={`https://open.spotify.com/embed/playlist/${PLAYLISTS[mood]}?utm_source=generator&theme=0`}
                width="100%"
                height="100%"
                frameBorder="0"
                allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
                title="Spotify Player"
                className="w-full h-full"
              />
            </Card>
          </div>

          {/* Sidebar / Controls */}
          <div className="lg:col-span-4 space-y-6">
            {/* Mascot Card */}
            <Card className="p-8 flex flex-col items-center justify-center text-center bg-card/50 backdrop-blur-md">
              <MoodMascot mood={mood} className="mb-6" />
              <h3 className="text-xl font-bold mb-1">Your Mood Companion</h3>
              <p className="text-muted-foreground text-sm">
                "I'm vibing with you!"
              </p>
            </Card>

            {/* Control Center */}
            <Card className="p-6 space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-bold flex items-center gap-2">
                  <Mic className={`w-4 h-4 ${listening ? "text-red-500 animate-pulse" : ""}`} />
                  Voice Control
                </h3>
                <Button 
                  size="sm" 
                  variant={listening ? "destructive" : "secondary"}
                  onClick={toggleListening}
                  disabled={!browserSupportsSpeechRecognition}
                >
                  {listening ? "Stop Listening" : "Start Listening"}
                </Button>
              </div>

              {!browserSupportsSpeechRecognition && (
                <p className="text-xs text-destructive">Browser does not support speech recognition.</p>
              )}

              {transcript && (
                <div className="p-3 bg-muted rounded-lg text-xs font-mono min-h-[3rem]">
                  {transcript}
                </div>
              )}

              <div className="space-y-4">
                <div className="flex items-center justify-center gap-4">
                  <Button variant="ghost" size="icon" onClick={() => toast({ title: "Previous" })}>
                    <SkipBack className="w-6 h-6" />
                  </Button>
                  <Button 
                    size="icon" 
                    className="w-14 h-14 rounded-full shadow-lg shadow-primary/20"
                    onClick={() => setIsPlaying(!isPlaying)}
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-1" />}
                  </Button>
                  <Button variant="ghost" size="icon" onClick={() => toast({ title: "Next" })}>
                    <SkipForward className="w-6 h-6" />
                  </Button>
                </div>

                <div className="flex items-center gap-3">
                  <Volume2 className="w-4 h-4 text-muted-foreground" />
                  <Slider 
                    value={volume} 
                    onValueChange={setVolume} 
                    max={100} 
                    step={1}
                    className="flex-1" 
                  />
                  <span className="text-xs text-muted-foreground w-8">{volume}%</span>
                </div>
              </div>

              <div className="border-t pt-4">
                <div className="flex items-start gap-2 text-xs text-muted-foreground">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <p>Try saying: "Play", "Pause", "Volume Up", "Next Song".</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
