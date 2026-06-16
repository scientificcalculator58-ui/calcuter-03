
"use client";

import React, { useState, useEffect, useMemo } from 'react';
import { Calculator } from '@/components/calculator';
import { SecureChat } from '@/components/secure-chat';
import { AuthScreen } from '@/components/auth-screen';
import { useUser, FirebaseClientProvider, initializeFirebase, useFirestore, useCollection } from '@/firebase';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { collection, query, orderBy, limit } from 'firebase/firestore';

// --- CONFIGURATION ---
// Set your secret unlock code here. 
// Enter this on the calculator and press '=' to reveal the protocol.
const ENIGMA_PROTOCOL_KEY = "777"; 
// ---------------------

const { firebaseApp, firestore, auth } = initializeFirebase();

function AppContent() {
  const { user, loading } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [decoyTrigger, setDecoyTrigger] = useState(0);

  // Listen for new messages to trigger discreet notification
  const messagesQuery = useMemo(() => {
    if (!db) return null;
    return query(
      collection(db, 'messages'),
      orderBy('timestamp', 'desc'),
      limit(1)
    );
  }, [db]);

  const { data: latestMessages } = useCollection(messagesQuery);

  // Discreet notification logic
  useEffect(() => {
    if (latestMessages && latestMessages.length > 0) {
      const latest = latestMessages[0];
      // Only notify if it's a new message, we aren't the sender, 
      // and we are currently in "Calculator" (locked) mode
      if (user && latest.senderId !== user.uid && !isUnlocked) {
        toast({
          title: "Calculation Ready",
          description: "ur calcution is ready",
          duration: 5000,
          onClick: () => {
            // Trigger a random number on the calculator as a decoy
            setDecoyTrigger(prev => prev + 1);
          },
        });
      }
    }
  }, [latestMessages, user, toast, isUnlocked]);

  const lockApplication = () => {
    setTransitioning(true);
    setTimeout(() => {
      setIsUnlocked(false);
      setTransitioning(false);
    }, 300);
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
      // Emergency Quick Lock with Escape
      if (e.key === 'Escape' && isUnlocked) {
        lockApplication();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isUnlocked]);

  if (loading) return (
    <div className="h-screen w-full bg-background flex items-center justify-center font-headline animate-pulse uppercase tracking-widest text-primary text-[10px]">
      Synchronising...
    </div>
  );

  return (
    <main className={cn(
      "h-screen w-full flex items-center justify-center transition-all duration-300 overflow-hidden bg-background",
      transitioning ? "blur-sm opacity-50" : "blur-0 opacity-100"
    )}>
      {!isUnlocked ? (
        <Calculator onUnlock={handleUnlock} secretCode={ENIGMA_PROTOCOL_KEY} decoyTrigger={decoyTrigger} />
      ) : !user ? (
        <AuthScreen onBack={lockApplication} />
      ) : (
        <SecureChat onBack={lockApplication} />
      )}
      
      {/* Rapid Emergency Lock Bar (Tap top of screen) */}
      {isUnlocked && (
        <div 
          className="fixed top-0 left-0 w-full h-2 z-[100] cursor-pointer active:bg-red-500/20"
          onClick={lockApplication}
          title="Emergency Protocol Lock"
        />
      )}
      <Toaster />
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
