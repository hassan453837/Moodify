import React, { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import * as faceapi from "face-api.js";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { Loader2, Camera, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Card } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const QUOTES = {
  happy: "Happiness is not something ready made. It comes from your own actions.",
  sad: "Tears come from the heart and not from the brain.",
  angry: "For every minute you remain angry, you give up sixty seconds of peace of mind.",
  fearful: "Fear is only as deep as the mind allows.",
  surprised: "Life is full of surprises, but you're the best one.",
  neutral: "Calmness is the cradle of power.",
};

export default function Detect() {
  const webcamRef = useRef<Webcam>(null);
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [detecting, setDetecting] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const [result, setResult] = useState<{ expression: string; probability: number } | null>(null);
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  // Load models on mount
  useEffect(() => {
    const loadModels = async () => {
      try {
        const MODEL_URL = "/models"; // Models should be in public/models
        // Using CDN for fallback if local fails or for simplicity in this generated code context
        const CDN_URL = "https://justadudewhohacks.github.io/face-api.js/models";
        
        await Promise.all([
          faceapi.nets.tinyFaceDetector.loadFromUri(CDN_URL),
          faceapi.nets.faceLandmark68Net.loadFromUri(CDN_URL),
          faceapi.nets.faceRecognitionNet.loadFromUri(CDN_URL),
          faceapi.nets.faceExpressionNet.loadFromUri(CDN_URL),
        ]);
        setModelsLoaded(true);
      } catch (err) {
        console.error("Failed to load models", err);
        toast({
          title: "Error Loading AI",
          description: "Could not load face detection models. Please refresh.",
          variant: "destructive",
        });
      }
    };
    loadModels();
  }, [toast]);

  const startDetection = () => {
    setDetecting(true);
    setCountdown(5);
    setResult(null);
  };

  // Countdown logic
  useEffect(() => {
    if (countdown === null) return;
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      captureEmotion();
    }
  }, [countdown]);

  const captureEmotion = async () => {
    if (!webcamRef.current?.video) return;

    try {
      const detections = await faceapi
        .detectSingleFace(webcamRef.current.video, new faceapi.TinyFaceDetectorOptions())
        .withFaceLandmarks()
        .withFaceExpressions();

      if (detections) {
        const expressions = detections.expressions;
        // Find highest probability emotion
        const max = Object.entries(expressions).reduce((a, b) => (a[1] > b[1] ? a : b));
        
        // Map disgusted to angry/sad for simplicity
        let mood = max[0];
        if (mood === "disgusted") mood = "angry";
        
        setResult({ expression: mood, probability: max[1] });
        setDetecting(false);
        setCountdown(null);
      } else {
        toast({
          title: "No Face Detected",
          description: "Could not see a face. Please try again.",
          variant: "destructive",
        });
        setDetecting(false);
        setCountdown(null);
      }
    } catch (err) {
      console.error(err);
      setDetecting(false);
      setCountdown(null);
    }
  };

  const confirmMood = () => {
    if (result) {
      localStorage.setItem("currentMood", result.expression);
      setLocation("/playlist");
    }
  };

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 flex flex-col items-center justify-center max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-4xl font-display font-bold mb-2">How are you feeling?</h1>
        <p className="text-muted-foreground">Let's find the perfect track for your vibe.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 w-full items-start">
        {/* Camera Feed Card */}
        <Card className="p-4 relative overflow-hidden bg-black aspect-video rounded-2xl flex items-center justify-center shadow-2xl shadow-primary/10">
          {!modelsLoaded && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-background/90 z-20">
              <Loader2 className="w-10 h-10 animate-spin text-primary mb-4" />
              <p className="font-medium">Loading AI Models...</p>
            </div>
          )}

          {countdown !== null && (
            <div className="absolute inset-0 flex items-center justify-center z-10 bg-black/40 backdrop-blur-sm">
              <motion.div
                key={countdown}
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1.5, opacity: 1 }}
                exit={{ scale: 2, opacity: 0 }}
                className="text-8xl font-bold text-white font-display"
              >
                {countdown === 0 ? "Scan!" : countdown}
              </motion.div>
            </div>
          )}

          <Webcam
            ref={webcamRef}
            audio={false}
            screenshotFormat="image/jpeg"
            className="w-full h-full object-cover rounded-xl transform scale-x-[-1]" 
            videoConstraints={{ facingMode: "user" }}
          />
        </Card>

        {/* Controls & Results */}
        <div className="flex flex-col gap-6 h-full justify-center">
          {!result ? (
            <Card className="p-8 border-dashed border-2 flex flex-col items-center justify-center text-center h-full min-h-[300px]">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4">
                <Camera className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold mb-2">Ready to Scan</h3>
              <p className="text-muted-foreground mb-6">
                Ensure your face is clearly visible and well-lit.
              </p>
              <Button 
                onClick={startDetection} 
                disabled={!modelsLoaded || detecting}
                size="lg"
                className="w-full"
              >
                {detecting ? "Analyzing..." : "Start Detection"}
              </Button>
            </Card>
          ) : (
            <Card className="p-8 h-full flex flex-col justify-between border-primary/20 bg-primary/5">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Detected Mood</h3>
                  <span className="text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
                    {Math.round(result.probability * 100)}% Confidence
                  </span>
                </div>
                <h2 className="text-4xl font-display font-bold capitalize text-primary mb-6">
                  {result.expression}
                </h2>
                
                <div className="bg-background/50 p-6 rounded-xl border border-primary/10 mb-8 italic text-lg text-center relative">
                  <span className="absolute top-2 left-2 text-4xl text-primary/20">"</span>
                  {QUOTES[result.expression as keyof typeof QUOTES] || QUOTES.neutral}
                  <span className="absolute bottom-2 right-2 text-4xl text-primary/20">"</span>
                </div>
              </div>

              <div className="flex gap-4">
                <Button onClick={startDetection} variant="outline" className="flex-1">
                  Try Again
                </Button>
                <Button onClick={confirmMood} className="flex-1">
                  Continue to Playlist
                </Button>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
