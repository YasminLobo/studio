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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Logo } from "@/components/logo";
import { CodeEffect } from "@/components/code-effect";
import { useToast } from "@/hooks/use-toast";
import React from "react";
import { useFirebase } from "@/firebase/provider";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const { auth, db } = useFirebase();
  const [name, setName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [password, setPassword] = React.useState('');
  const [subscription, setSubscription] = React.useState('');


  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth || !db) return;

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      // Salva informações adicionais no Firestore
      await setDoc(doc(db, "users", user.uid), {
        name: name,
        email: user.email,
        subscription: subscription,
        createdAt: new Date(),
      });
      
      toast({
        title: "Conta criada!",
        description: "Seu cadastro foi realizado com sucesso.",
      });
      router.push("/browse");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Erro no cadastro",
        description: error.message,
      });
      console.error("Erro no cadastro:", error);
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
          <CardTitle className="text-3xl font-headline text-primary">// Criar Conta</CardTitle>
          <CardDescription>
            Comece sua jornada de aprendizado conosco.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
            <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                <Label htmlFor="name">Nome</Label>
                <Input id="name" type="text" placeholder="Seu nome completo" required className="bg-background/50 border-primary/30 focus:border-primary" value={name} onChange={(e) => setName(e.target.value)}/>
                </div>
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
                <Input id="password" type="password" required className="bg-background/50 border-primary/30 focus:border-primary" value={password} onChange={(e) => setPassword(e.target.value)}/>
                </div>
                <div className="space-y-2">
                <Label htmlFor="subscription">Plano de Assinatura</Label>
                <Select name="subscription" required onValuechange={setSubscription}>
                    <SelectTrigger className="bg-background/50 border-primary/30 focus:border-primary">
                    <SelectValue placeholder="Selecione um plano" />
                    </SelectTrigger>
                    <SelectContent>
                    <SelectItem value="iniciante">Iniciante</SelectItem>
                    <SelectItem value="intermediario">Intermediário</SelectItem>
                    <SelectItem value="avancado">Avançado</SelectItem>
                    </SelectContent>
                </Select>
                </div>
                <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground">
                    Cadastrar()
                </Button>
            </form>
        </CardContent>
        <CardFooter className="flex flex-col items-stretch gap-4">
            <CardDescription className="text-center">
              {"Já tem uma conta? "}
              <Link href="/login" className="text-primary hover:underline">
                login()
              </Link>
            </CardDescription>
        </CardFooter>
      </Card>
    </div>
  );
}
