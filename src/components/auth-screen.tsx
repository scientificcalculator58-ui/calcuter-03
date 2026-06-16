
"use client";

import React, { useState } from 'react';
import { Shield, ArrowLeft, Mail, Lock, User, Github } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

interface AuthScreenProps {
  onBack: () => void;
}

export function AuthScreen({ onBack }: AuthScreenProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setLoading(true);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(cred.user, { displayName: name });
      }
    } catch (error) {
      console.error("Auth failed", error);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogle = async () => {
    if (!auth) return;
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  return (
    <div className="w-full max-w-md px-4 animate-fade-in">
      <Card className="border-white/5 bg-secondary/20 backdrop-blur-xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <Shield className="w-8 h-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl tracking-tighter uppercase font-headline">Secure Identity</CardTitle>
          <p className="text-muted-foreground text-xs uppercase tracking-widest mt-1">Access Enigma Protocol</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAuth} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <Input 
                    placeholder="Codename" 
                    className="pl-10 bg-black/20 border-white/5" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                  />
                </div>
              </div>
            )}
            <div className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  type="email" 
                  placeholder="Encrypted Address" 
                  className="pl-10 bg-black/20 border-white/5" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-2">
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  type="password" 
                  placeholder="Cipher Key" 
                  className="pl-10 bg-black/20 border-white/5" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90" disabled={loading}>
              {loading ? "Decrypting..." : (isLogin ? "Unlock Channel" : "Establish Link")}
            </Button>
          </form>
          
          <div className="mt-6 flex flex-col gap-3">
             <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/5" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-transparent px-2 text-muted-foreground">Alternative Auth</span>
              </div>
            </div>
            <Button variant="outline" className="w-full border-white/5 bg-white/5" onClick={handleGoogle}>
              Sign in with Security Token
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-xs text-muted-foreground hover:text-primary transition-colors uppercase tracking-widest"
          >
            {isLogin ? "Register new secure entity" : "Return to login"}
          </button>
          <Button variant="ghost" className="w-full text-muted-foreground hover:text-white" onClick={onBack}>
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Calculator
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
