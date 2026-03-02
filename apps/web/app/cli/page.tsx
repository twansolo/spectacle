import Link from "next/link";
import { Package, Terminal } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export default function CliPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      <header className="border-b border-border bg-card/50 backdrop-blur">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80">
            <Package className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">Spectacle</span>
          </Link>
          <nav className="flex gap-4">
            <Link href="/" className="text-sm text-muted-foreground hover:text-foreground">
              Home
            </Link>
            <Link href="/wizard" className="text-sm text-muted-foreground hover:text-foreground">
              Wizard
            </Link>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-4 py-16">
        <section className="mx-auto max-w-2xl">
          <div className="flex items-center gap-3">
            <Terminal className="h-10 w-10 text-primary" />
            <h1 className="text-3xl font-bold">Spectacle CLI</h1>
          </div>
          <p className="mt-4 text-muted-foreground">
            Use the interactive Python CLI to generate RPM SPEC files from your terminal.
          </p>

          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Installation</CardTitle>
              <CardDescription>From the spectacle root directory</CardDescription>
            </CardHeader>
            <CardContent>
              <pre className="overflow-x-auto rounded-lg bg-muted p-4 font-mono text-sm">
                {`cd apps/cli
pip install -e .
spectacle init`}
              </pre>
            </CardContent>
          </Card>

          <Card className="mt-6">
            <CardHeader>
              <CardTitle>Commands</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <code className="rounded bg-muted px-1 py-0.5">spectacle init</code>
                <p className="mt-1 text-sm text-muted-foreground">
                  Interactive wizard. Answer prompts to create a .spec file.
                </p>
              </div>
              <div>
                <code className="rounded bg-muted px-1 py-0.5">spectacle init -n -N myapp -V 1.0</code>
                <p className="mt-1 text-sm text-muted-foreground">
                  Non-interactive mode for CI. Uses defaults.
                </p>
              </div>
              <div>
                <code className="rounded bg-muted px-1 py-0.5">spectacle validate myapp.spec</code>
                <p className="mt-1 text-sm text-muted-foreground">
                  Basic validation of a SPEC file.
                </p>
              </div>
              <div>
                <code className="rounded bg-muted px-1 py-0.5">spectacle build myapp.spec</code>
                <p className="mt-1 text-sm text-muted-foreground">
                  Run rpmbuild (Linux only). Requires rpm-build.
                </p>
              </div>
            </CardContent>
          </Card>

          <div className="mt-8">
            <Link href="/wizard">
              <Button>Use Web Wizard Instead</Button>
            </Link>
          </div>
        </section>
      </main>
    </div>
  );
}
