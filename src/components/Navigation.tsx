import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const Navigation = () => {
  const location = useLocation();
  
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/order", label: "Order Services" },
    { path: "/provider", label: "Provider Dashboard" },
    { path: "/admin", label: "Admin" },
  ];

  return (
    <nav className="bg-background/95 backdrop-blur-sm border-b border-border sticky top-0 z-50">
      <div className="container mx-auto px-4 relative" style={{background: 'linear-gradient(90deg, #fef7ed 0%, #ddd6fe 50%, #fef7ed 100%)', borderRadius: '0 0 20px 20px'}}>
        <div className="absolute inset-0 opacity-20 bg-gradient-to-r from-orange-100 via-purple-100 to-blue-100 rounded-b-xl"></div>
        <div className="flex items-center justify-between h-16 relative z-10">
          <Link to="/" className="text-2xl font-bold text-foreground">
            M-Life services
          </Link>
          
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-primary",
                  location.pathname === item.path
                    ? "text-primary"
                    : "text-muted-foreground"
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm">
              Sign In
            </Button>
            <Button variant="hero" size="sm">
              Get Started
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;