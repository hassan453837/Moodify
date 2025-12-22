import { motion } from "framer-motion";
import { Link } from "wouter";
import { Camera, Grid, PlayCircle, ArrowRight, Activity, Smile, Music } from "lucide-react";
import { Button } from "@/components/ui/button";

// Unsplash images for sections
// Hero background: Abstract colorful waves
// https://images.unsplash.com/photo-1550684848-fac1c5b4e853

export default function Home() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.5, ease: "easeOut" } }
  };

  return (
    <div className="min-h-screen pt-16 overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative py-24 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-background z-10" />
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse-slow" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: "1s" }} />
        </div>

        <div className="container relative z-20 mx-auto px-4">
          <motion.div 
            className="text-center max-w-3xl mx-auto"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              AI-Powered Mood Detection
            </motion.div>
            
            <motion.h1 variants={itemVariants} className="text-5xl md:text-7xl font-display font-bold leading-tight mb-6">
              Your Mood, <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-purple-400">
                Your Music.
              </span>
            </motion.h1>
            
            <motion.p variants={itemVariants} className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Moodify uses advanced facial recognition to detect your emotions and curates the perfect playlist to match your vibe.
            </motion.p>
            
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/detect">
                <Button size="lg" className="rounded-full px-8 h-12 text-lg shadow-lg shadow-primary/25">
                  <Camera className="mr-2 w-5 h-5" />
                  Try Detection
                </Button>
              </Link>
              <Link href="/manual">
                <Button variant="outline" size="lg" className="rounded-full px-8 h-12 text-lg hover:bg-muted/50">
                  <Grid className="mr-2 w-5 h-5" />
                  Select Manually
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Activity,
                title: "Real-time Detection",
                desc: "Advanced AI analyzes your facial expressions instantly to understand how you feel.",
                color: "text-blue-500",
                bg: "bg-blue-500/10"
              },
              {
                icon: Music,
                title: "Smart Playlists",
                desc: "Automatically curated Spotify playlists that resonate with your current emotional state.",
                color: "text-purple-500",
                bg: "bg-purple-500/10"
              },
              {
                icon: Smile,
                title: "Mood Tracking",
                desc: "Get insights into your emotional patterns with our intelligent tracking system.",
                color: "text-yellow-500",
                bg: "bg-yellow-500/10"
              }
            ].map((feature, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="bg-card border border-border/50 rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-6 ${feature.bg} ${feature.color}`}>
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold font-display mb-4">How It Works</h2>
            <p className="text-muted-foreground">Three simple steps to your perfect playlist</p>
          </div>

          <div className="grid md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-12 left-1/6 right-1/6 h-0.5 bg-border -z-10" />
            
            {[
              { step: "01", title: "Allow Camera", desc: "Enable camera access for our secure, client-side detection." },
              { step: "02", title: "Scan Face", desc: "Let our AI analyze your expression in seconds." },
              { step: "03", title: "Enjoy Music", desc: "Listen to a playlist perfectly matched to your mood." }
            ].map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="text-center bg-background"
              >
                <div className="w-24 h-24 rounded-full bg-card border-4 border-background shadow-lg flex items-center justify-center mx-auto mb-6 text-2xl font-bold font-display text-primary relative z-10">
                  {step.step}
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-muted-foreground px-4">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-primary/5 border-y border-primary/10">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-6">Ready to find your rhythm?</h2>
          <Link href="/detect">
            <Button size="lg" className="rounded-full px-10 h-14 text-lg">
              Get Started <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
}
