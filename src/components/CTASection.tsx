import { Button } from "@/components/ui/button";

const CTASection = () => {
  return (
    <section className="bg-primary py-20 text-center">
      <div className="container">
        <h2 className="text-3xl font-bold text-primary-foreground">
          Ready to Start Your Journey?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-primary-foreground/80">
          Join hundreds of students already earning money and building their
          portfolios through skill exchange.
        </p>
        <Button
          size="lg"
          variant="secondary"
          className="mt-8"
        >
          Sign Up Now
        </Button>
      </div>
    </section>
  );
};

export default CTASection;
