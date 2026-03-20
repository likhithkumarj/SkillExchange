import { Code2, Palette, BookOpen, Video } from "lucide-react";

const categories = [
  { name: "Programming", icon: Code2 },
  { name: "Design", icon: Palette },
  { name: "Tutoring", icon: BookOpen },
  { name: "Video Editing", icon: Video },
];

const CategoriesSection = () => {
  return (
    <section className="bg-secondary/40 py-20">
      <div className="container text-center">
        <h2 className="text-3xl font-bold text-foreground">Popular Skill Categories</h2>
        <p className="mt-3 text-muted-foreground">
          Explore the diverse skills available on our platform
        </p>

        <div className="mt-12 grid grid-cols-2 gap-6 md:grid-cols-4">
          {categories.map((cat) => (
            <div
              key={cat.name}
              className="flex flex-col items-center gap-4 rounded-xl border border-border bg-card p-8 shadow-sm transition-shadow hover:shadow-md"
            >
              <cat.icon className="h-10 w-10 text-primary" />
              <span className="font-semibold text-foreground">{cat.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
