import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-background py-20 md:py-28">
      {/* Subtle gradient blob */}
      <div className="absolute right-0 top-0 -z-10 h-[500px] w-[600px] rounded-full bg-primary/5 blur-3xl" />

      <div className="container grid items-center gap-12 md:grid-cols-2">
        <div className="space-y-8">
          <h1 className="text-4xl font-bold tracking-tight md:text-5xl lg:text-6xl">
            Your Skills,{" "}
            <span className="text-primary">Your Opportunity</span>
          </h1>
          <p className="max-w-lg text-lg text-muted-foreground">
            Connect with fellow students, share your expertise, and earn money
            through peer-to-peer skill exchange. The student freelance platform
            built for you.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg">Get Started</Button>
            <Button variant="outline" size="lg" asChild>
              <Link to="/browse">Browse as Guest</Link>
            </Button>
          </div>

          <div className="flex gap-10 pt-4">
            <div>
              <p className="text-2xl font-bold text-foreground">100+</p>
              <p className="text-sm text-muted-foreground">Active Students</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">500+</p>
              <p className="text-sm text-muted-foreground">Jobs Posted</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-foreground">50+</p>
              <p className="text-sm text-muted-foreground">Skills Available</p>
            </div>
          </div>
        </div>

        {/* Illustration placeholder */}
        <div className="hidden md:block">
          <div className="mx-auto w-full max-w-md rounded-2xl bg-secondary/60 p-8 shadow-lg">
            <div className="space-y-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 rounded-xl bg-background p-4 shadow-sm">
                  <div className="h-10 w-10 rounded-full bg-primary/20" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3 w-3/4 rounded bg-muted" />
                    <div className="h-2 w-1/2 rounded bg-muted" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
