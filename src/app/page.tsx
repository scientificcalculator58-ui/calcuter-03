
"use client";

import React, { useState, useEffect, useMemo, useRef } from 'react';
import { Calculator } from '@/components/calculator';
import { SecureChat } from '@/components/secure-chat';
import { AuthScreen } from '@/components/auth-screen';
import { useUser, FirebaseClientProvider, initializeFirebase, useFirestore, useCollection, useFirebase } from '@/firebase';
import { cn } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { Toaster } from '@/components/ui/toaster';
import { collection, query, orderBy, limit } from 'firebase/firestore';
import { AlertCircle } from 'lucide-react';

// --- CONFIGURATION ---
// Set your secret unlock code here. 
// Enter this on the calculator and press '=' to reveal the protocol.
const ENIGMA_PROTOCOL_KEY = "777"; 
// ---------------------

const { firebaseApp, firestore, auth } = initializeFirebase();

function AppContent() {
  const { user, loading } = useUser();
  const db = useFirestore();
  const { firebaseApp: appInstance } = useFirebase();
  const { toast } = useToast();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [transitioning, setTransitioning] = useState(false);
  const [decoyTrigger, setDecoyTrigger] = useState(0);
  const lastMessageIdRef = useRef<string | null>(null);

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
      
      // Only notify if it's a NEW message we haven't seen in this session
      // and it's not from the current user, and the app is locked.
      if (user && latest.senderId !== user.uid && !isUnlocked && latest.id !== lastMessageIdRef.current) {
        lastMessageIdRef.current = (latest as any).id;
        
        toast({
          title: "System Update",
          description: "ur calcution is ready",
          duration: 5000,
          onClick: () => {
            // Decoy action: show a calculation on the locked screen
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
    if (!appInstance) {
      toast({
        variant: "destructive",
        title: "Protocol Offline",
        description: "Firebase configuration is missing. Link to uplink failed.",
      });
      return;
    }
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

  if (loading && appInstance) return (
    <div className="h-screen w-full bg-background flex items-center justify-center font-headline animate-pulse uppercase tracking-widest text-primary text-[10px]">
      Synchronising...
    </div>
  );

  return (
    <main className={cn(
      "h-screen w-full flex items-center justify-center transition-all duration-300 overflow-hidden bg-background",
      transitioning ? "blur-sm opacity-50" : "blur-0 opacity-100"
    )}>
      {/* Protocol Configuration Status */}
      {!appInstance && (
        <div className="fixed bottom-4 left-4 right-4 z-[200] p-4 bg-destructive/10 border border-destructive/20 rounded-xl backdrop-blur-xl animate-fade-in flex items-center gap-4">
          <AlertCircle className="w-5 h-5 text-destructive shrink-0" />
          <div className="flex-1">
            <h3 className="text-[10px] font-bold uppercase tracking-widest text-destructive">Configuration Required</h3>
            <p className="text-[9px] text-muted-foreground uppercase tracking-tight">Setup Firebase Console for Enigma Protocol.</p>
          </div>
        </div>
      )}

      {!isUnlocked ? (
        <Calculator onUnlock={handleUnlock} secretCode={ENIGMA_PROTOCOL_KEY} decoyTrigger={decoyTrigger} />
      ) : !user ? (
        <AuthScreen onBack={lockApplication} />
      ) : (
        <SecureChat onBack={lockApplication} />
      )}
      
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
