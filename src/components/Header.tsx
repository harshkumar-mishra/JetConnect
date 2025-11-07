import react from 'react';
import { Button } from './ui/button';
import { Plane } from 'lucide-react';

export const Header = () => {
  return (
    <>
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Plane className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-foreground">SkyBooker</span>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#flights" className="text-foreground hover:text-primary transition-colors">
            Flights
          </a>
          <a href="#destinations" className="text-foreground hover:text-primary transition-colors">
            Destinations
          </a>
          <a href="#deals" className="text-foreground hover:text-primary transition-colors">
            Deals
          </a>
        </div>
        
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="text-foreground">
            Sign In
          </Button>
          <Button variant='ghost'>Sign Up</Button>
        </div>
      </div>
    </nav>
    </>
  )
    

        }