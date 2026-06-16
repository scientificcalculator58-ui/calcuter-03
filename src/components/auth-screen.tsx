"use client";

import React, { useState } from 'react';
import { Shield, ArrowLeft, Mail, Lock } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth';

interface AuthScreenProps {
  onBack: () => void;
}

/**
 * Authentication screen restricted to Login only. 
 * Registration must be performed manually in the Firebase Console.
 */
export function AuthScreen({ onBack }: AuthScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const auth = useAuth();

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!auth) return;
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
    } catch (error) {
      // Errors are handled centrally via the FirebaseErrorListener if they occur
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
      <Card className="border-white/5 bg-secondary/20 backdrop-blur-xl shadow-2xl">
        <CardHeader className="text-center">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <Shield className="w-8 h-8 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl tracking-tighter uppercase font-headline">Secure Identity</CardTitle>
          <p className="text-muted-foreground text-[10px] uppercase tracking-[0.3em] mt-1 font-medium">Enigma Access Point</p>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleAuth} className="space-y-4">
            <div className="space-y-2">
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input 
                  type="email" 
                  placeholder="Encrypted Address" 
                  className="pl-10 bg-black/20 border-white/5 focus:ring-primary/50" 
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
                  className="pl-10 bg-black/20 border-white/5 focus:ring-primary/50" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold uppercase tracking-widest text-xs h-12" disabled={loading}>
              {loading ? "Establishing Link..." : "Unlock Protocol"}
            </Button>
          </form>
          
          <div className="mt-8 flex flex-col gap-3">
             <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-white/5" />
              </div>
              <div className="relative flex justify-center text-[9px] uppercase tracking-widest">
                <span className="bg-transparent px-2 text-muted-foreground">Token Verification</span>
              </div>
            </div>
            <Button variant="outline" className="w-full border-white/5 bg-white/5 hover:bg-white/10 text-xs uppercase" onClick={handleGoogle}>
              Sign in with Security Token
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col gap-4">
          <p className="text-[9px] text-muted-foreground text-center uppercase tracking-widest opacity-50">
            Internal Access Only. Direct Registration Disabled.
          </p>
          <Button variant="ghost" className="w-full text-muted-foreground hover:text-white text-xs uppercase tracking-widest" onClick={onBack}>
            <ArrowLeft className="w-3 h-3 mr-2" />
            Terminate Protocol
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
