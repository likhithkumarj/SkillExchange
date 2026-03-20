import { Lightbulb, Search, TrendingUp, Users, Shield, Bell } from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "Share Your Skills",
    description: "Showcase your talents like coding, design, writing, and more to the campus community.",
  },
  {
    icon: Search,
    title: "Find Opportunities",
    description: "Browse and apply for jobs posted by other students seeking your expertise.",
  },
  {
    icon: TrendingUp,
    title: "Earn & Grow",
    description: "Build your portfolio, earn money, and grow your professional network.",
  },
  {
    icon: Users,
    title: "Connect with Peers",
    description: "Collaborate with fellow students and build meaningful professional relationships.",
  },
  {
    icon: Shield,
    title: "Secure Transactions",
    description: "Track payments, manage your wallet, and maintain transaction history securely.",
  },
  {
    icon: Bell,
    title: "Real-time Updates",
    description: "Get instant notifications about job applications, status changes, and feedback.",
  },
];

const FeaturesSection = () => {
  return (
    <section className="py-20">
      <div className="container text-center">
        <h2 className="text-3xl font-bold text-foreground">Why Choose SkillExchange?</h2>
        <p className="mt-3 text-muted-foreground">
          Everything you need to succeed as a student freelancer
        </p>

        <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-border bg-card p-6 text-left shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-4 inline-flex rounded-lg bg-primary/10 p-3">
                <feature.icon className="h-6 w-6 text-primary" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-foreground">{feature.title}</h3>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
