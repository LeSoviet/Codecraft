import { Button } from "@/components/ui/button";
import { BookOpen, User, Menu } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

const Header = () => {
  const location = useLocation();
  
  return (
    <header className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center space-x-2">
          <BookOpen className="h-8 w-8 text-primary" />
          <span className="text-2xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            CodeCraft
          </span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-6">
          <Link 
            to="/" 
            className={`transition-colors ${
              location.pathname === "/" 
                ? "text-primary" 
                : "text-foreground hover:text-primary"
            }`}
          >
            Inicio
          </Link>
          <Link 
            to="/learn" 
            className={`transition-colors ${
              location.pathname === "/learn" 
                ? "text-primary" 
                : "text-foreground hover:text-primary"
            }`}
          >
            Aprender
          </Link>
          <Link 
            to="/projects" 
            className={`transition-colors ${
              location.pathname === "/projects" 
                ? "text-primary" 
                : "text-foreground hover:text-primary"
            }`}
          >
            Proyectos
          </Link>
          <Link 
            to="/pricing" 
            className={`transition-colors ${
              location.pathname === "/pricing" 
                ? "text-primary" 
                : "text-foreground hover:text-primary"
            }`}
          >
            Precios
          </Link>
        </nav>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <Button variant="ghost" size="sm" className="hidden md:flex">
            Iniciar Sesión
          </Button>
          <Button size="sm" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
            Empezar Gratis
          </Button>
          <Button variant="ghost" size="sm" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
};

export default Header;