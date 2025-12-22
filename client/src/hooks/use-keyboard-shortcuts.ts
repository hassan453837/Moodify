import { useEffect } from "react";
import { useLocation } from "wouter";

export function useKeyboardShortcuts() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      // Check for Alt key combinations
      if (event.altKey) {
        switch (event.key.toLowerCase()) {
          case "h":
            event.preventDefault();
            setLocation("/");
            break;
          case "d":
            event.preventDefault();
            setLocation("/detect");
            break;
          case "m":
            event.preventDefault();
            setLocation("/manual");
            break;
          case "p":
            event.preventDefault();
            setLocation("/playlist");
            break;
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setLocation]);
}
