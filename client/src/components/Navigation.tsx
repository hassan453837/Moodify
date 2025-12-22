import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Smile, Camera, Grid, HelpCircle, Music, Menu, X } from "lucide-react";
import { useState } from "react";
import { ThemeToggle } from "./ThemeToggle";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Home", icon: Smile },
  { href: "/detect", label: "Detect", icon: Camera },
  { href: "/manual", label: "Manual", icon: Grid },
  { href: "/playlist", label: "Playlist", icon: Music },
  { href: "/about", label: "About", icon: HelpCircle },
];

export function Navigation() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b bg-background/80 backdrop-blur-md border-border/50">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground transform group-hover:rotate-12 transition-transform duration-300">
            <Smile className="w-5 h-5" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight">Moodify</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-1">
          {links.map((link) => {
            const isActive = location === link.href;
            return (
              <Link key={link.href} href={link.href}>
                <div className={`
                  relative px-4 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer
                  ${isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'}
                `}>
                  {isActive && (
                    <motion.div
                      layoutId="nav-bg"
                      className="absolute inset-0 bg-primary/10 rounded-lg"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative flex items-center gap-2">
                    <link.icon className="w-4 h-4" />
                    {link.label}
                  </span>
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          
          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <div className="flex flex-col gap-4 mt-8">
                  {links.map((link) => (
                    <Link key={link.href} href={link.href}>
                      <div 
                        className="flex items-center gap-4 px-4 py-3 rounded-lg hover:bg-muted cursor-pointer"
                        onClick={() => setIsOpen(false)}
                      >
                        <link.icon className="w-5 h-5 text-primary" />
                        <span className="font-medium text-lg">{link.label}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
