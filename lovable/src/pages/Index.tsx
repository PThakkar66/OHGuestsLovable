import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Card from "@/components/Card";
import { Button } from "@/components/ui/button";

const Index = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-20 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground md:text-5xl lg:text-6xl">
            Welcome to Your Boilerplate
          </h1>
          <p className="mx-auto mb-8 max-w-2xl text-lg text-muted-foreground">
            A clean, minimal starting point for your next project. Built with React, Vite, and Tailwind CSS.
          </p>
          <div className="flex gap-4 justify-center">
            <Button size="lg">Get Started</Button>
            <Button variant="outline" size="lg">Learn More</Button>
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-4 py-16">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card
              title="Fast & Modern"
              description="Built with Vite for lightning-fast development and optimized production builds."
            />
            <Card
              title="Fully Typed"
              description="TypeScript support out of the box for better developer experience and code quality."
            />
            <Card
              title="Tailwind CSS"
              description="Utility-first CSS framework for rapid UI development with consistent design."
            />
            <Card
              title="Component Library"
              description="Pre-built shadcn/ui components that are accessible and customizable."
            />
            <Card
              title="Routing Ready"
              description="React Router configured for seamless navigation between pages."
            />
            <Card
              title="GitHub Ready"
              description="Easy integration with GitHub for version control and collaboration."
            />
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default Index;
