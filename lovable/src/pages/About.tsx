import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Card from "@/components/Card";

const About = () => {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      
      <main className="flex-1">
        <section className="container mx-auto px-4 py-20">
          <div className="mx-auto max-w-3xl">
            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground">
              About This Boilerplate
            </h1>
            <p className="mb-8 text-lg text-muted-foreground">
              This is a minimal, production-ready boilerplate designed to help you start building 
              your MVP quickly. It includes everything you need to get started with modern web development.
            </p>

            <div className="space-y-6">
              <Card title="Technology Stack">
                <ul className="space-y-2 text-muted-foreground">
                  <li>• React 18 - Modern UI library</li>
                  <li>• Vite - Fast build tool and dev server</li>
                  <li>• TypeScript - Type-safe JavaScript</li>
                  <li>• Tailwind CSS - Utility-first CSS framework</li>
                  <li>• React Router - Client-side routing</li>
                  <li>• shadcn/ui - High-quality component library</li>
                </ul>
              </Card>

              <Card title="Getting Started">
                <p className="text-muted-foreground">
                  This boilerplate is ready to be linked to your GitHub repository. Simply connect 
                  your GitHub account in the Lovable interface and start building your MVP. All changes 
                  will automatically sync to your repository.
                </p>
              </Card>

              <Card title="What's Next?">
                <p className="text-muted-foreground">
                  Start customizing the components, add your own pages, and build out your features. 
                  The modular structure makes it easy to extend and maintain as your project grows.
                </p>
              </Card>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
};

export default About;
