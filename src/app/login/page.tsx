"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Logo } from "@/components/logo";
import { CodeEffect } from "@/components/code-effect";
import { useToast } from "@/hooks/use-toast";
import React from "react";
import { useFirebase } from "@/firebase/provider";
import { signInWithEmailAndPassword } from "firebase/auth";

export default function LoginPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { auth, db } = useFirebase();
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');


  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;
      toast({
        title: "Login bem-sucedido!",
        description: `Bem-vindo de volta, ${user.email}.`,
      });
      router.push("/browse");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Falha no login",
        description: "Email ou senha incorretos.",
      });
      console.error("Erro no login:", error);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4 relative overflow-hidden">
      <CodeEffect />
      <div className="absolute top-8 left-8 z-10">
        <Logo />
      </div>
      <Card className="w-full max-w-md bg-card/80 backdrop-blur-sm border-primary/20 z-10">
        <CardHeader>
          <CardTitle className="text-3xl font-headline text-primary">// Entrar</CardTitle>
        </CardHeader>
          <CardContent className="space-y-4">
            <form onSubmit={handleLogin} className="space-y-4">
                <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                    id="email"
                    type="email"
                    placeholder="seuemail@exemplo.com"
                    required
                    className="bg-background/50 border-primary/30 focus:border-primary"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
                </div>
                <div className="space-y-2">
                <Label htmlFor="password">Senha</Label>
                <Input 
                    id="password" 
                    type="password" 
                    required 
                    className="bg-background/50 border-primary/30 focus:border-primary"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
                </div>
                 <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Login()
                </Button>
            </form>
          </CardContent>
          <CardFooter className="flex flex-col items-stretch gap-4">
            <CardDescription className="text-center">
              {"Novo por aqui? "}
              <Link href="/signup" className="text-primary hover:underline">
                signup()
              </Link>
            </CardDescription>
          </CardFooter>
      </Card>
    </div>
  );
}
