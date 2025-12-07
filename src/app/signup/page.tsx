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
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithPopup, getAdditionalUserInfo } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";

const GoogleIcon = () => (
    <svg className="mr-2 h-4 w-4" viewBox="0 0 24 24">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
      <path d="M1 1h22v22H1z" fill="none" />
    </svg>
  );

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

  const handleGoogleSignIn = async () => {
    if (!auth || !db) return;
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      const additionalInfo = getAdditionalUserInfo(result);

      // Se for um novo usuário, salva no Firestore.
      // Se o usuário já existir, a popup do Google apenas faz o login.
      if (additionalInfo?.isNewUser) {
        await setDoc(doc(db, "users", user.uid), {
          name: user.displayName,
          email: user.email,
          subscription: "iniciante", // Plano padrão
          createdAt: new Date(),
        });
         toast({
            title: "Conta criada com o Google!",
            description: "Seu cadastro foi realizado com sucesso.",
        });
      } else {
         toast({
            title: "Login bem-sucedido!",
            description: `Bem-vindo de volta, ${user.email}.`,
        });
      }
     
      router.push("/browse");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Falha no cadastro com Google",
        description: "Não foi possível autenticar com o Google.",
      });
      console.error("Erro no cadastro com Google:", error);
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
                <Select name="subscription" required onValueChange={setSubscription}>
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
             <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-card px-2 text-muted-foreground">
                    Ou continue com
                    </span>
                </div>
            </div>
            <Button variant="outline" className="w-full" onClick={handleGoogleSignIn}>
              <GoogleIcon />
              Google
            </Button>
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
