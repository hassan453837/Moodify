import { Card } from "@/components/ui/card";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function About() {
  const teamMembers = [
    {
      name: "Saad Ahmed",
      role: "UI/UX Designer",
      initials: "SA"
    },
    {
      name: "Muhammad Hassan",
      role: "ML Engineer",
      initials: "MH"
    }
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-display font-bold mb-4">About Moodify</h1>
          <p className="text-xl text-muted-foreground">
            Bridging the gap between human emotion and artificial intelligence through music.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <Card className="p-8 bg-gradient-to-br from-primary/5 to-transparent border-primary/10">
            <h2 className="text-2xl font-bold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              We believe music is the universal language of emotion. Our goal is to create a seamless, 
              magical experience where technology understands how you feel and responds with the perfect soundtrack, 
              enhancing your emotional wellbeing instantly.
            </p>
          </Card>
          <Card className="p-8">
            <h2 className="text-2xl font-bold mb-4">The Technology</h2>
            <p className="text-muted-foreground leading-relaxed">
              Moodify leverages client-side Machine Learning (TensorFlow.js) to ensure your privacy. 
              No images are ever sent to a server. We combine facial expression analysis with the 
              Spotify API to create personalized auditory environments.
            </p>
          </Card>
        </div>

        <div className="mb-16">
          <h2 className="text-3xl font-bold font-display text-center mb-8">Meet the Team</h2>
          <div className="grid md:grid-cols-2 gap-8 max-w-2xl mx-auto">
            {teamMembers.map((member) => (
              <Card key={member.name} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="w-24 h-24 rounded-full bg-muted mx-auto mb-4 overflow-hidden relative group">
                  {/* Placeholder for team avatars */}
                  <div className="absolute inset-0 bg-primary/10 flex items-center justify-center text-primary font-bold text-2xl">
                    {member.initials}
                  </div>
                </div>
                <h3 className="font-bold text-lg mb-1">{member.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{member.role}</p>
                <div className="flex justify-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Github className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Linkedin className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Twitter className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        <div className="bg-muted/50 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Get in Touch</h2>
          <p className="text-muted-foreground mb-6">
            Have questions or suggestions? We'd love to hear from you.
          </p>
          <Button size="lg" className="rounded-full">
            <Mail className="w-4 h-4 mr-2" /> Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
}