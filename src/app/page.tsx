
"use client";

import React, { useState, useEffect } from 'react';
import { Calculator } from '@/components/calculator';
import { SecureChat } from '@/components/secure-chat';
import { AuthScreen } from '@/components/auth-screen';
import { useUser, FirebaseClientProvider, initializeFirebase } from '@/firebase';
import { cn } from '@/lib/utils';

const { firebaseApp, firestore, auth } = initializeFirebase();

function AppContent() {
  const { user, loading } = useUser();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [transitioning, setTransitioning] = useState(false);

  const lockApplication = () => {
    setIsUnlocked(false);
  };

  const handleUnlock = () => {
    setTransitioning(true);
    setTimeout(() => {
      setIsUnlocked(true);
      setTransitioning(false);
    }, 300);
  };

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isUnlocked) {
        lockApplication();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isUnlocked]);

  if (loading) return <div className="h-screen w-full bg-background flex items-center justify-center font-headline animate-pulse uppercase tracking-widest text-primary">Initializing Neural Link...</div>;

  return (
    <main className={cn(
      "h-screen w-full flex items-center justify-center transition-all duration-300 overflow-hidden",
      transitioning ? "blur-transition-enter blur-transition-active" : ""
    )}>
      {!isUnlocked ? (
        <Calculator onUnlock={handleUnlock} secretCode="12345" />
      ) : !user ? (
        <AuthScreen onBack={lockApplication} />
      ) : (
        <SecureChat onBack={lockApplication} />
      )}
      
      {isUnlocked && (
        <div 
          className="fixed top-0 left-0 w-full h-1 z-50 cursor-pointer active:bg-red-500/10"
          onClick={lockApplication}
          title="Rapid Mask"
        />
      )}
    </main>
  );
}

export default function CipherCalc() {
  return (
    <FirebaseClientProvider firebaseApp={firebaseApp} firestore={firestore} auth={auth}>
      <AppContent />
    </FirebaseClientProvider>
  );
}
