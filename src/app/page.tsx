import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Code, Lightbulb, Users, Trophy } from "lucide-react";
import Link from "next/link";

const LandingHeader = () => (
  <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div className="container flex h-14 items-center">
      <Link href="/" className="flex items-center gap-2 font-bold">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" className="h-6 w-6">
          <rect width="256" height="256" fill="none"></rect>
          <path d="M139.7,176.3,128,224,96,184V160" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
          <path d="M192,160h24a8,8,0,0,0,8-8V88a8,8,0,0,0-8-8H184" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
          <path d="M151.7,137.9,192,112l-40-24-40,24,40.3,25.9A8,8,0,0,0,151.7,137.9Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
          <path d="M96,160,55.7,134.1a8,8,0,0,1,0-12.2L96,96l40.3,25.9a8,8,0,0,1,0,12.2L96,160Z" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></path>
          <line x1="32" y1="112" x2="64" y2="112" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="16"></line>
        </svg>
        <span className="text-lg">EngiCollab</span>
      </Link>
      <nav className="ml-auto flex items-center gap-2">
        <Button variant="ghost" asChild>
          <Link href="/login">Log In</Link>
        </Button>
        <Button asChild>
          <Link href="/signup">Sign Up</Link>
        </Button>
      </nav>
    </div>
  </header>
);

const LandingFooter = () => (
  <footer className="border-t">
    <div className="container py-8 flex items-center justify-between">
      <p className="text-sm text-muted-foreground">© 2024 EngiCollab. All rights reserved.</p>
      <div className="flex gap-4">
        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Privacy Policy</Link>
        <Link href="#" className="text-sm text-muted-foreground hover:text-foreground">Terms of Service</Link>
      </div>
    </div>
  </footer>
);


const features = [
  {
    icon: <Lightbulb className="h-8 w-8 text-primary" />,
    title: "Solve Problems",
    description: "Post problem statements and get brilliant ideas and solutions from a diverse community of engineering students.",
  },
  {
    icon: <Users className="h-8 w-8 text-primary" />,
    title: "Build Teams",
    description: "Connect with students from various branches, form teams, and assign roles to bring your innovative projects to life.",
  },
  {
    icon: <Code className="h-8 w-8 text-primary" />,
    title: "Innovate & Create",
    description: "Transform ideas into reality. Collaborate on pilot projects and track their journey from concept to completion.",
  },
  {
    icon: <Trophy className="h-8 w-8 text-primary" />,
    title: "Compete & Win",
    description: "Participate in mini-hackathons, showcase your skills, and win exciting prizes while solving real-world challenges.",
  },
];

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <LandingHeader />
      <main className="flex-1">
        <section className="py-20 md:py-32">
          <div className="container text-center">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl lg:text-7xl font-headline">
              Collaborate. Innovate. Engineer.
            </h1>
            <p className="mx-auto max-w-[700px] text-lg text-muted-foreground md:text-xl mt-4">
              EngiCollab is the ultimate platform for engineering students to connect, share ideas, and build the future, together.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild>
                <Link href="/signup">Get Started</Link>
              </Button>
              <Button size="lg" variant="secondary" asChild>
                <Link href="/problems">Explore Problems</Link>
              </Button>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-24 bg-secondary">
          <div className="container">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline">Why EngiCollab?</h2>
              <p className="mx-auto max-w-[600px] text-muted-foreground md:text-lg mt-3">
                Unlock your potential with a platform built for cross-disciplinary collaboration.
              </p>
            </div>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
                      {feature.icon}
                    </div>
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  );
}
