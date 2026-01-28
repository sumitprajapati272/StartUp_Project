import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLogin, useRegister } from "@/hooks/use-auth";
import { Link, useLocation } from "wouter";
import { api } from "@shared/routes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { motion } from "framer-motion";

interface AuthPageProps {
  mode: "login" | "register";
}

export default function AuthPage({ mode }: AuthPageProps) {
  const [, setLocation] = useLocation();
  const loginMutation = useLogin();
  const registerMutation = useRegister();
  
  const isLogin = mode === "login";
  const schema = isLogin ? api.auth.login.input : api.auth.register.input;

  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      username: "",
      password: "",
      role: "user", // hidden default
    },
  });

  const onSubmit = (data: any) => {
    if (isLogin) {
      loginMutation.mutate(data);
    } else {
      registerMutation.mutate(data);
    }
  };

  const isLoading = loginMutation.isPending || registerMutation.isPending;

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Panel - Visuals */}
      <div className="hidden lg:flex flex-col justify-between p-12 bg-card relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-background to-secondary/20 opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/30 rounded-full blur-[100px]" />
        
        <div className="relative z-10">
          <Link href="/">
             <h2 className="text-3xl font-bold font-display tracking-tighter">
              Startup<span className="text-primary">Perks</span>
            </h2>
          </Link>
        </div>

        <div className="relative z-10">
          <h1 className="text-5xl font-bold mb-6">
            Fuel your startup's <br />
            <span className="text-gradient-primary">growth engine.</span>
          </h1>
          <p className="text-xl text-muted-foreground">
            Join the community of founders saving millions on software and services.
          </p>
        </div>
        
        <div className="relative z-10 text-sm text-muted-foreground">
          &copy; StartupPerks Platform
        </div>
      </div>

      {/* Right Panel - Form */}
      <div className="flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold">{isLogin ? "Welcome Back" : "Create Account"}</h2>
            <p className="text-muted-foreground mt-2">
              {isLogin ? "Enter your credentials to access your dashboard." : "Get started with your free account today."}
            </p>
          </div>

          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="username">Username</Label>
              <Input 
                id="username" 
                placeholder="founder@startup.com" 
                className="h-12 bg-white/5 border-white/10 focus:border-primary focus:ring-primary/20"
                {...form.register("username")} 
              />
              {form.formState.errors.username && (
                <p className="text-sm text-destructive">{form.formState.errors.username.message as string}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input 
                id="password" 
                type="password"
                className="h-12 bg-white/5 border-white/10 focus:border-primary focus:ring-primary/20"
                {...form.register("password")} 
              />
              {form.formState.errors.password && (
                <p className="text-sm text-destructive">{form.formState.errors.password.message as string}</p>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full h-12 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 neon-glow"
              disabled={isLoading}
            >
              {isLoading && <Loader2 className="mr-2 h-5 w-5 animate-spin" />}
              {isLogin ? "Sign In" : "Sign Up"}
            </Button>
          </form>

          <div className="text-center text-sm">
            <span className="text-muted-foreground">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
            </span>
            <Link href={isLogin ? "/register" : "/login"}>
              <span className="text-primary hover:underline cursor-pointer font-semibold">
                {isLogin ? "Sign up" : "Log in"}
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
