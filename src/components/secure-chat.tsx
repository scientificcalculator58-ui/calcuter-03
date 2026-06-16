
"use client";

import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Send, Shield, Zap, PowerOff, Ghost, Bot, Calculator as CalculatorIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useFirestore, useUser, useCollection } from '@/firebase';
import { collection, addDoc, serverTimestamp, orderBy, query, limit, doc, updateDoc, deleteDoc, Timestamp } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';
import { cn } from '@/lib/utils';

interface SecureChatProps {
  onBack: () => void;
}

/**
 * Helper to format the time remaining until message self-destruct.
 */
function formatTimeLeft(seconds: number) {
  if (seconds <= 0) return "Expired";
  if (seconds > 3600) {
    const hours = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    return `${hours}h ${mins}m`;
  }
  if (seconds > 60) {
    return `${Math.floor(seconds / 60)}m ${seconds % 60}s`;
  }
  return `${seconds}s`;
}

export function SecureChat({ onBack }: SecureChatProps) {
  const [inputValue, setInputValue] = useState('');
  const [isTransmitting, setIsTransmitting] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const db = useFirestore();
  const { user } = useUser();

  const messagesQuery = useMemo(() => {
    if (!db) return null;
    return query(
      collection(db, 'messages'),
      orderBy('timestamp', 'asc'),
      limit(50)
    );
  }, [db]);

  const { data: messages = [] } = useCollection(messagesQuery);

  // Auto-scroll to bottom
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Seen Tracking and Auto-Deletion Logic
  useEffect(() => {
    if (!db || !user || !messages.length) return;

    const now = Date.now();
    
    messages.forEach((msg) => {
      // 1. Mark as seen if read by other
      if (msg.senderId !== user.uid && !msg.seenAt) {
        const seenAtDate = new Date();
        const expiresAtDate = new Date(seenAtDate.getTime() + 86400000); // 24 hours
        
        const msgRef = doc(db, 'messages', msg.id);
        const updateData = {
          seenAt: Timestamp.fromDate(seenAtDate),
          expiresAt: Timestamp.fromDate(expiresAtDate)
        };

        updateDoc(msgRef, updateData)
          .catch(async () => {
            const permissionError = new FirestorePermissionError({
              path: msgRef.path,
              operation: 'update',
              requestResourceData: updateData,
            });
            errorEmitter.emit('permission-error', permissionError);
          });
      }

      // 2. Self-destruct logic (Deletion)
      if (msg.expiresAt) {
        const expiry = msg.expiresAt.toDate().getTime();
        if (now >= expiry) {
          const msgRef = doc(db, 'messages', msg.id);
          deleteDoc(msgRef)
            .catch(async () => {
              const permissionError = new FirestorePermissionError({
                path: msgRef.path,
                operation: 'delete',
              });
              errorEmitter.emit('permission-error', permissionError);
            });
        }
      }
    });

    // Polling interval for deletions
    const interval = setInterval(() => {
      const currentTime = Date.now();
      messages.forEach((msg) => {
        if (msg.expiresAt) {
          const expiry = msg.expiresAt.toDate().getTime();
          if (currentTime >= expiry) {
            const msgRef = doc(db, 'messages', msg.id);
            deleteDoc(msgRef).catch(async () => {
              const permissionError = new FirestorePermissionError({
                path: msgRef.path,
                operation: 'delete',
              });
              errorEmitter.emit('permission-error', permissionError);
            });
          }
        }
      });
    }, 10000);

    return () => clearInterval(interval);
  }, [messages, user, db]);

  const handleSendMessage = () => {
    if (!inputValue.trim() || !db || !user || isTransmitting) return;

    const content = inputValue;
    const messageData = {
      senderId: user.uid,
      senderName: user.displayName || 'Anonymous',
      content: content,
      timestamp: serverTimestamp(),
      seenAt: null,
      expiresAt: null
    };

    setInputValue('');
    const messagesCollection = collection(db, 'messages');

    addDoc(messagesCollection, messageData)
      .catch(async () => {
        const permissionError = new FirestorePermissionError({
          path: messagesCollection.path,
          operation: 'create',
          requestResourceData: messageData,
        });
        errorEmitter.emit('permission-error', permissionError);
      });
  };

  const handleSignOut = async () => {
    const auth = (await import('firebase/auth')).getAuth();
    auth.signOut();
  };

  return (
    <div className="flex flex-col h-full w-full max-w-2xl mx-auto bg-background animate-fade-in relative">
      <header className="flex items-center justify-between p-4 border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onBack}
            className="rounded-full hover:bg-white/5 text-muted-foreground"
            title="Return to Calculator"
          >
            <CalculatorIcon className="w-4 h-4 text-primary" />
          </Button>
          <div className="flex flex-col">
            <h1 className="text-sm font-semibold tracking-wide flex items-center gap-2">
              <Shield className="w-3 h-3 text-primary" />
              ENIGMA CHANNEL
            </h1>
            <span className="text-[10px] text-accent flex items-center gap-1 uppercase tracking-tighter">
              <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
              Protocol 24h Destruct Active
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Button 
            variant="outline" 
            size="sm" 
            onClick={onBack}
            className="hidden sm:flex border-white/5 bg-white/5 hover:bg-white/10 text-[9px] uppercase tracking-widest gap-2 font-bold px-3 h-8"
          >
            <CalculatorIcon className="w-3 h-3" />
            Go To Stealth
          </Button>
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleSignOut}
            className="text-muted-foreground hover:text-destructive"
            title="Terminate Session"
          >
            <PowerOff className="w-4 h-4" />
          </Button>
        </div>
      </header>

      <div className="flex-1 overflow-hidden relative">
        <ScrollArea className="h-full px-4 pt-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[70vh] text-center space-y-4 opacity-30 px-8">
              <Ghost className="w-12 h-12 stroke-[1]" />
              <div className="space-y-1">
                <p className="text-sm font-medium">Clear Airwaves</p>
                <p className="text-xs">No active packets detected in the stream.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6 pb-20">
              {messages.map((msg) => {
                const isOwn = msg.senderId === user?.uid;
                const expiresAt = msg.expiresAt?.toDate();
                const secondsLeft = expiresAt ? Math.max(0, Math.floor((expiresAt.getTime() - Date.now()) / 1000)) : null;

                return (
                  <div
                    key={msg.id}
                    className={cn(
                      "flex flex-col max-w-[85%] group animate-fade-in",
                      isOwn ? "ml-auto items-end" : "items-start"
                    )}
                  >
                    <div className="flex items-center gap-2 mb-1 opacity-50">
                      {!isOwn && <Bot className="w-3 h-3 text-accent" />}
                      <span className="text-[10px] uppercase font-bold tracking-widest text-primary/80">
                        {isOwn ? 'YOU' : msg.senderName}
                      </span>
                      {secondsLeft !== null && (
                        <span className="text-[9px] bg-destructive/20 text-destructive px-1 rounded animate-pulse">
                          T-{formatTimeLeft(secondsLeft)}
                        </span>
                      )}
                    </div>
                    <div
                      className={cn(
                        "px-4 py-3 rounded-2xl text-sm leading-relaxed border shadow-lg",
                        isOwn
                          ? "bg-primary/10 border-primary/20 text-foreground rounded-tr-none"
                          : "bg-secondary/40 border-white/5 text-muted-foreground rounded-tl-none"
                      )}
                    >
                      {msg.content}
                    </div>
                    <span className="text-[9px] mt-1 text-muted-foreground/30 font-mono">
                      {msg.timestamp?.toDate().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                  </div>
                );
              })}
              <div ref={scrollRef} />
            </div>
          )}
        </ScrollArea>
      </div>

      <div className="p-4 border-t border-white/5 bg-background">
        <div className="relative flex items-center gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Transmit secure packet..."
            className="flex-1 bg-secondary/30 border-white/10 focus-visible:ring-accent rounded-full px-5 py-6 text-sm"
            disabled={isTransmitting}
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isTransmitting}
            className="rounded-full w-12 h-12 p-0 flex items-center justify-center bg-primary hover:bg-primary/90 disabled:opacity-30 transition-all"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-[10px] text-center mt-3 text-muted-foreground/20 uppercase tracking-[0.2em] font-medium">
          Zero-Retention Storage Layer v4.1
        </p>
      </div>
    </div>
  );
}
