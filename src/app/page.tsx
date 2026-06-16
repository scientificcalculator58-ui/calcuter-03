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
// Enter this on the calculator and press '=' to reveal the login/chat screen.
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

  useEffect(() => {
    if (latestMessages && latestMessages.length > 0) {
      const latest = latestMessages[0];
      // Only notify if it's a new message and we aren't the sender
      if (user && latest.senderId !== user.uid) {
        toast({
          title: "Protocol Alert",
          description: "ur calcution is ready",
          onClick: () => {
            setIsUnlocked(false);
            setDecoyTrigger(prev => prev + 1);
          },
        });
      }
    }
  }, [latestMessages, user, toast]);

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

  if (loading) return (
    <div className="h-screen w-full bg-background flex items-center justify-center font-headline animate-pulse uppercase tracking-widest text-primary text-xs">
      Initialising encrypted uplink...
    </div>
  );

  return (
    <main className={cn(
      "h-screen w-full flex items-center justify-center transition-all duration-300 overflow-hidden",
      transitioning ? "blur-transition-enter blur-transition-active" : ""
    )}>
      {!isUnlocked ? (
        <Calculator onUnlock={handleUnlock} secretCode={ENIGMA_PROTOCOL_KEY} decoyTrigger={decoyTrigger} />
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
