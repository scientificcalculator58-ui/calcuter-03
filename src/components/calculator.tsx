"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface CalculatorProps {
  onUnlock: () => void;
  secretCode: string;
}

export function Calculator({ onUnlock, secretCode }: CalculatorProps) {
  const [display, setDisplay] = useState('0');
  const [equation, setEquation] = useState('');
  const [lastValue, setLastValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [shouldReset, setShouldReset] = useState(false);

  const handleNumber = (num: string) => {
    if (display === '0' || shouldReset) {
      setDisplay(num);
      setShouldReset(false);
    } else {
      setDisplay(display + num);
    }
  };

  const handleOperator = (op: string) => {
    const current = parseFloat(display);
    if (lastValue === null) {
      setLastValue(current);
    } else if (operator) {
      const result = calculate(lastValue, current, operator);
      setLastValue(result);
      setDisplay(String(result));
    }
    setOperator(op);
    setShouldReset(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return a / b;
      default: return b;
    }
  };

  const handleEquals = () => {
    // Hidden Trigger Logic
    if (display === secretCode) {
      onUnlock();
      return;
    }

    if (!operator || lastValue === null) return;
    const current = parseFloat(display);
    const result = calculate(lastValue, current, operator);
    setDisplay(String(result));
    setLastValue(null);
    setOperator(null);
    setShouldReset(true);
  };

  const handleClear = () => {
    setDisplay('0');
    setLastValue(null);
    setOperator(null);
    setShouldReset(false);
  };

  const buttons = [
    { label: 'C', onClick: handleClear, className: 'text-accent' },
    { label: '/', onClick: () => handleOperator('/'), className: 'text-primary' },
    { label: '*', onClick: () => handleOperator('*'), className: 'text-primary' },
    { label: '-', onClick: () => handleOperator('-'), className: 'text-primary' },
    { label: '7', onClick: () => handleNumber('7') },
    { label: '8', onClick: () => handleNumber('8') },
    { label: '9', onClick: () => handleNumber('9') },
    { label: '+', onClick: () => handleOperator('+'), className: 'text-primary row-span-2' },
    { label: '4', onClick: () => handleNumber('4') },
    { label: '5', onClick: () => handleNumber('5') },
    { label: '6', onClick: () => handleNumber('6') },
    { label: '1', onClick: () => handleNumber('1') },
    { label: '2', onClick: () => handleNumber('2') },
    { label: '3', onClick: () => handleNumber('3') },
    { label: '=', onClick: handleEquals, className: 'bg-primary text-primary-foreground row-span-2' },
    { label: '0', onClick: () => handleNumber('0'), className: 'col-span-2' },
    { label: '.', onClick: () => handleNumber('.') },
  ];

  return (
    <div className="flex flex-col h-full w-full max-w-md mx-auto bg-background p-4 safe-area-bottom">
      <div className="flex-1 flex flex-col justify-end items-end p-6 mb-8 bg-card rounded-2xl shadow-inner border border-white/5">
        <div className="text-muted-foreground text-sm font-body h-6 truncate">
          {lastValue !== null ? `${lastValue} ${operator || ''}` : ''}
        </div>
        <div className="text-6xl font-headline font-light tracking-tight truncate w-full text-right overflow-hidden">
          {display}
        </div>
      </div>

      <div className="grid grid-cols-4 grid-rows-5 gap-3 h-[60%]">
        {buttons.map((btn, i) => (
          <button
            key={i}
            onClick={btn.onClick}
            className={cn(
              "flex items-center justify-center rounded-2xl text-xl font-headline transition-all active:scale-95 duration-75",
              "bg-secondary/40 hover:bg-secondary/60 text-foreground border border-white/5",
              btn.className
            )}
          >
            {btn.label}
          </button>
        ))}
      </div>
    </div>
  );
}