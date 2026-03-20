import { Link, useLocation } from "react-router-dom";
import { Briefcase , User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";
import { supabase } from "../supabaseClient";

const Navbar = () => {
  const location = useLocation();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    // 🔥 Get session FIRST
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
    });
  
    // 🔥 Listen for changes (login/logout)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });
  
    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2">
          <Briefcase  className="h-6 w-6 text-primary" />
          <span className="text-xl font-bold text-primary">SkillExchange</span>
        </Link>

        {/* Nav Links */}
        <div className="flex items-center gap-6">
          
          <Link
            to="/"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location.pathname === "/" ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Home
          </Link>

          <Link
            to="/browse"
            className={`text-sm font-medium transition-colors hover:text-primary ${
              location.pathname === "/browse" ? "text-foreground" : "text-muted-foreground"
            }`}
          >
            Browse Jobs
          </Link>

          {/* Auth Button */}
          {user ? (
            <>
           
              <Link to="/dashboard" className={`text-sm font-medium transition-colors hover:text-primary ${
              location.pathname === "/dashboard" ? "text-foreground" : "text-muted-foreground"
            }`}>
                Dashboard
              </Link>
            
            <Button size="sm" className="gap-2" asChild>
              <Link to="/profile">
                <User className="h-4 w-4" />
                {user.user_metadata?.name || "Dashboard"}
              </Link>
            </Button>
            </>
          ) : (
            <Button size="sm" className="gap-2" asChild>
              <Link to="/signin">
                <User className="h-4 w-4" />
                Sign In
              </Link>
            </Button>
          )}

        </div>
      </div>
    </nav>
  );
};

export default Navbar;