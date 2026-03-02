import Link from "next/link";
import { Package, Terminal, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <header className="border-b border-border bg-card/50 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <Package className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">Spectacle</span>
          </div>
          <nav className="flex gap-4">
            <Link
              href="https://rpm-packaging-guide.github.io/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-muted-foreground hover:text-foreground"
            >
              RPM Guide
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <section className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl">
            RPM Packaging,{" "}
            <span className="text-primary">Simplified</span>
          </h1>
          <p className="mt-6 text-lg text-muted-foreground">
            Create RPM SPEC files in minutes. Our wizard guides you through every step—no
            packaging expertise required.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="text-base">
              <Link href="/wizard">Start Wizard</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-base">
              <Link href="/cli">CLI Docs</Link>
            </Button>
          </div>
        </section>

        <section className="mt-24 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <Card className="border-border/50">
            <CardHeader>
              <Zap className="mb-2 h-10 w-10 text-primary" />
              <CardTitle>Step-by-step</CardTitle>
              <CardDescription>
                Answer a few questions. Get a production-ready SPEC file. No guesswork.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="border-border/50">
            <CardHeader>
              <Package className="mb-2 h-10 w-10 text-primary" />
              <CardTitle>Script, Python, or C</CardTitle>
              <CardDescription>
                Supports shell scripts, Python, and compiled C/C++ with Makefile.
              </CardDescription>
            </CardHeader>
          </Card>
          <Card className="border-border/50 sm:col-span-2 lg:col-span-1">
            <CardHeader>
              <Terminal className="mb-2 h-10 w-10 text-primary" />
              <CardTitle>Web + CLI</CardTitle>
              <CardDescription>
                Use the web wizard or the Python CLI. Same flow, your choice.
              </CardDescription>
            </CardHeader>
          </Card>
        </section>
      </main>

      <footer className="mt-24 border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
          Spectacle · RPM Packaging Wizard · Based on the{" "}
          <a
            href="https://rpm-packaging-guide.github.io/"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-foreground"
          >
            RPM Packaging Guide
          </a>
        </div>
      </footer>
    </div>
  );
}
