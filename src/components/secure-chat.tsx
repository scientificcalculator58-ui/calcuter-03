"use client";

import React, { useState, useRef, useEffect } from 'react';
import { Send, Shield, Zap, ArrowLeft, Ghost, User, Bot, Trash2 } from 'lucide-react';
import { enigmaAIChatInteraction } from '@/ai/flows/enigma-ai-chat-interaction';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface SecureChatProps {
  onBack: () => void;
}

export function SecureChat({ onBack }: SecureChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      const response = await enigmaAIChatInteraction({ message: userMessage.content });
      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: response.response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: "Error: Secure channel communication failed.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const clearMessages = () => {
    setMessages([]);
  };

  return (
    <div className="flex flex-col h-full w-full max-w-2xl mx-auto bg-background animate-fade-in">
      {/* Secure Header */}
      <header className="flex items-center justify-between p-4 border-b border-white/5 bg-background/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onBack}
            className="rounded-full hover:bg-white/5 text-muted-foreground"
          >
            <Zap className="w-4 h-4 stroke-[1.5]" />
          </Button>
          <div className="flex flex-col">
            <h1 className="text-sm font-semibold tracking-wide flex items-center gap-2">
              <Shield className="w-3 h-3 text-primary stroke-[1.5]" />
              ENIGMA CHANNEL
            </h1>
            <span className="text-[10px] text-accent flex items-center gap-1 uppercase tracking-tighter">
              <span className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
              End-to-End Encrypted Session
            </span>
          </div>
        </div>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={clearMessages}
          className="text-muted-foreground hover:text-destructive transition-colors"
        >
          <Trash2 className="w-4 h-4 stroke-[1.5]" />
        </Button>
      </header>

      {/* Chat View */}
      <div className="flex-1 overflow-hidden relative">
        <ScrollArea className="h-full px-4 pt-4">
          {messages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-[70vh] text-center space-y-4 opacity-30 px-8">
              <Ghost className="w-12 h-12 stroke-[1]" />
              <div className="space-y-1">
                <p className="text-sm font-medium">No Active Session History</p>
                <p className="text-xs">Self-destruct mode active. Memories are ephemeral.</p>
              </div>
            </div>
          ) : (
            <div className="space-y-6 pb-20">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={cn(
                    "flex flex-col max-w-[85%] group animate-fade-in",
                    msg.role === 'user' ? "ml-auto items-end" : "items-start"
                  )}
                >
                  <div className="flex items-center gap-2 mb-1 opacity-50 group-hover:opacity-100 transition-opacity">
                    {msg.role === 'assistant' && <Bot className="w-3 h-3 stroke-[1.5]" />}
                    <span className="text-[10px] uppercase font-semibold tracking-widest">
                      {msg.role === 'assistant' ? 'ENIGMA CORE' : 'SECURE_ENTITY'}
                    </span>
                    {msg.role === 'user' && <User className="w-3 h-3 stroke-[1.5]" />}
                  </div>
                  <div
                    className={cn(
                      "px-4 py-3 rounded-2xl text-sm leading-relaxed border",
                      msg.role === 'user'
                        ? "bg-primary/10 border-primary/20 text-foreground rounded-tr-none"
                        : "bg-secondary/40 border-white/5 text-muted-foreground rounded-tl-none"
                    )}
                  >
                    {msg.content}
                  </div>
                  <span className="text-[9px] mt-1 text-muted-foreground/40 font-mono">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
              ))}
              {isLoading && (
                <div className="flex items-center gap-2 text-xs text-muted-foreground animate-pulse px-4">
                  <span className="w-1 h-1 bg-accent rounded-full" />
                  <span className="w-1 h-1 bg-accent rounded-full delay-75" />
                  <span className="w-1 h-1 bg-accent rounded-full delay-150" />
                  <span className="ml-1 uppercase tracking-tighter">Processing Neural Link...</span>
                </div>
              )}
              <div ref={scrollRef} />
            </div>
          )}
        </ScrollArea>
      </div>

      {/* Input Field */}
      <div className="p-4 border-t border-white/5 bg-background">
        <div className="relative flex items-center gap-2">
          <Input
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
            placeholder="Transmit secure packet..."
            className="flex-1 bg-secondary/50 border-white/10 focus-visible:ring-accent rounded-full px-5 py-6 text-sm placeholder:text-muted-foreground/30"
          />
          <Button
            onClick={handleSendMessage}
            disabled={!inputValue.trim() || isLoading}
            className="rounded-full w-12 h-12 p-0 flex items-center justify-center bg-primary hover:bg-primary/90 shadow-lg shadow-primary/20 transition-all disabled:opacity-30"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        <p className="text-[10px] text-center mt-3 text-muted-foreground/30 uppercase tracking-[0.2em] font-medium">
          Secure Transmit Layer v4.0.2
        </p>
      </div>
    </div>
  );
}