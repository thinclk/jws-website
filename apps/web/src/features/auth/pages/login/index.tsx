import { type FormEvent, useState } from "react";
import { Link } from "react-router";
import { Eye, EyeOff, LockKeyhole, LogIn, Sparkles, User } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/shared/components/ui/card";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { login } from "@/shared/services/api";
import type { AdminUser } from "@/shared/types";

interface LoginProps {
  onLogin: (token: string, user: AdminUser) => void;
}

export function Login({ onLogin }: LoginProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const response = await login(username, password);
      onLogin(response.token, response.user);
    } catch (requestError) {
      setError(requestError instanceof Error ? requestError.message : "Unable to sign in.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <div className="grid min-h-screen lg:grid-cols-[minmax(0,0.9fr)_minmax(420px,1fr)]">
        <section className="hidden flex-col justify-between bg-sidebar px-10 py-8 text-sidebar-foreground lg:flex">
          <Link to="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-sidebar-primary text-sidebar-primary-foreground">
              <Sparkles className="h-6 w-6" />
            </div>
            <span className="text-lg font-semibold">JWS Cleaning Services</span>
          </Link>

          <div className="max-w-xl space-y-4">
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-sidebar-foreground/60">
              Admin dashboard
            </p>
            <h1 className="text-3xl font-semibold leading-tight sm:text-4xl">
              Manage services, jobs, and quote requests from one place.
            </h1>
            <p className="max-w-lg text-base text-sidebar-foreground/70">
              Sign in to update your services, publish before &amp; after photos, and follow up on leads.
            </p>
          </div>

          <p className="text-sm text-sidebar-foreground/60">JWS Cleaning Services &middot; Admin access only</p>
        </section>

        <section className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 lg:px-10">
          <div className="w-full max-w-md space-y-6">
            <Link to="/" className="flex items-center gap-3 lg:hidden">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Sparkles className="h-6 w-6" />
              </div>
              <span className="text-lg font-semibold">JWS Cleaning Services</span>
            </Link>

            <Card className="rounded-lg shadow-sm">
              <CardHeader>
                <CardTitle className="text-2xl">Welcome back</CardTitle>
                <CardDescription>Sign in to manage your JWS Cleaning Services site.</CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-5" onSubmit={handleSubmit}>
                  <div className="space-y-2">
                    <Label htmlFor="username">Username or email</Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="username"
                        type="text"
                        placeholder="admin"
                        className="h-11 pl-10"
                        autoComplete="username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        required
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="password">Password</Label>
                    <div className="relative">
                      <LockKeyhole className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="Enter your password"
                        className="h-11 px-10"
                        autoComplete="current-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                      />
                      <Button
                        type="button"
                        variant="ghost"
                        size="icon"
                        className="absolute right-1 top-1/2 h-8 w-8 -translate-y-1/2"
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        onClick={() => setShowPassword((value) => !value)}
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  {error ? (
                    <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                      {error}
                    </p>
                  ) : null}

                  <Button type="submit" className="h-11 w-full" disabled={isSubmitting}>
                    <LogIn className="h-4 w-4" />
                    {isSubmitting ? "Signing in..." : "Sign in"}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <p className="text-center text-xs text-muted-foreground">
              <Link to="/" className="hover:text-foreground hover:underline">
                &larr; Back to the public site
              </Link>
            </p>
          </div>
        </section>
      </div>
    </main>
  );
}
