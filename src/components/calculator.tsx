
"use client";

import React, { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';

interface CalculatorProps {
  onUnlock: () => void;
  secretCode: string;
  decoyTrigger?: number;
}

/**
 * A professional scientific calculator that doubles as a stealth access point.
 * Entering the secret code and pressing '=' triggers the onUnlock callback.
 */
export function Calculator({ onUnlock, secretCode, decoyTrigger }: CalculatorProps) {
  const [display, setDisplay] = useState('0');
  const [lastValue, setLastValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<string | null>(null);
  const [shouldReset, setShouldReset] = useState(false);
  const [isRad, setIsRad] = useState(true);

  // Decoy logic for notifications: display a random math constant
  useEffect(() => {
    if (decoyTrigger && decoyTrigger > 0) {
      const decoys = [
        '3.14159265',
        '2.71828182',
        '0.86602540',
        '0.70710678',
        '1.61803398',
        '1024.0000',
        '42.000000',
        '0.50000000'
      ];
      const randomDecoy = decoys[Math.floor(Math.random() * decoys.length)];
      setDisplay(randomDecoy);
      setShouldReset(true);
    }
  }, [decoyTrigger]);

  const formatResult = (num: number): string => {
    if (isNaN(num) || !isFinite(num)) return "Error";
    const result = Number(num.toPrecision(12));
    return String(result);
  };

  const handleNumber = (num: string) => {
    if (display === '0' || shouldReset) {
      setDisplay(num);
      setShouldReset(false);
    } else {
      // Prevent multiple decimals
      if (num === '.' && display.includes('.')) return;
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
      setDisplay(formatResult(result));
    }
    setOperator(op);
    setShouldReset(true);
  };

  const calculate = (a: number, b: number, op: string): number => {
    switch (op) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b !== 0 ? a / b : NaN;
      case '^': return Math.pow(a, b);
      default: return b;
    }
  };

  const handleScientific = (fn: string) => {
    const current = parseFloat(display);
    let result = 0;
    const val = isRad ? current : (current * Math.PI) / 180;

    switch (fn) {
      case 'sin': result = Math.sin(val); break;
      case 'cos': result = Math.cos(val); break;
      case 'tan': result = Math.tan(val); break;
      case 'sqrt': result = current >= 0 ? Math.sqrt(current) : NaN; break;
      case 'log': result = current > 0 ? Math.log10(current) : NaN; break;
      case 'ln': result = current > 0 ? Math.log(current) : NaN; break;
      case 'sqr': result = current * current; break;
      case 'exp': result = Math.exp(current); break;
      case 'inv': result = current !== 0 ? 1 / current : NaN; break;
      default: return;
    }

    setDisplay(formatResult(result));
    setShouldReset(true);
  };

  const handleConstant = (constant: string) => {
    if (constant === 'pi') setDisplay(formatResult(Math.PI));
    if (constant === 'e') setDisplay(formatResult(Math.E));
    setShouldReset(true);
  };

  const handleEquals = () => {
    // ENIGMA PROTOCOL: Secret code check happens exclusively on Equals press
    if (display === secretCode) {
      onUnlock();
      return;
    }

    if (!operator || lastValue === null) return;
    const current = parseFloat(display);
    const result = calculate(lastValue, current, operator);
    setDisplay(formatResult(result));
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
    { label: 'Rad', onClick: () => setIsRad(!isRad), className: cn('text-xs', isRad ? 'text-primary' : 'text-muted-foreground') },
    { label: 'sin', onClick: () => handleScientific('sin'), className: 'text-primary/80 text-sm' },
    { label: 'cos', onClick: () => handleScientific('cos'), className: 'text-primary/80 text-sm' },
    { label: 'tan', onClick: () => handleScientific('tan'), className: 'text-primary/80 text-sm' },
    { label: 'π', onClick: () => handleConstant('pi'), className: 'text-primary/80 text-sm' },
    
    { label: '√', onClick: () => handleScientific('sqrt'), className: 'text-primary/80 text-sm' },
    { label: 'x²', onClick: () => handleScientific('sqr'), className: 'text-primary/80 text-sm' },
    { label: 'xʸ', onClick: () => handleOperator('^'), className: 'text-primary/80 text-sm' },
    { label: 'log', onClick: () => handleScientific('log'), className: 'text-primary/80 text-sm' },
    { label: 'ln', onClick: () => handleScientific('ln'), className: 'text-primary/80 text-sm' },

    { label: 'C', onClick: handleClear, className: 'text-destructive font-bold' },
    { label: 'e', onClick: () => handleConstant('e'), className: 'text-primary/80 text-sm' },
    { label: '1/x', onClick: () => handleScientific('inv'), className: 'text-primary/80 text-sm' },
    { label: '/', onClick: () => handleOperator('/'), className: 'text-accent font-bold' },
    { label: '*', onClick: () => handleOperator('*'), className: 'text-accent font-bold' },

    { label: '7', onClick: () => handleNumber('7') },
    { label: '8', onClick: () => handleNumber('8') },
    { label: '9', onClick: () => handleNumber('9') },
    { label: '-', onClick: () => handleOperator('-'), className: 'text-accent font-bold' },
    { label: '(', onClick: () => {}, className: 'opacity-50 cursor-not-allowed' },

    { label: '4', onClick: () => handleNumber('4') },
    { label: '5', onClick: () => handleNumber('5') },
    { label: '6', onClick: () => handleNumber('6') },
    { label: '+', onClick: () => handleOperator('+'), className: 'text-accent font-bold' },
    { label: ')', onClick: () => {}, className: 'opacity-50 cursor-not-allowed' },

    { label: '1', onClick: () => handleNumber('1') },
    { label: '2', onClick: () => handleNumber('2') },
    { label: '3', onClick: () => handleNumber('3') },
    { label: '0', onClick: () => handleNumber('0') },
    { label: '.', onClick: () => handleNumber('.') },

    { label: '=', onClick: handleEquals, className: 'bg-primary text-primary-foreground col-span-5 rounded-2xl h-14 text-2xl mt-2' },
  ];

  return (
    <div className="flex flex-col h-full w-full max-w-lg mx-auto bg-background p-4 safe-area-bottom">
      {/* Display Area */}
      <div className="flex-1 flex flex-col justify-end items-end p-6 mb-6 bg-card rounded-2xl shadow-inner border border-white/5 overflow-hidden">
        <div className="text-muted-foreground text-xs font-mono h-5 flex items-center gap-2">
          {isRad ? 'RAD' : 'DEG'}
          {lastValue !== null ? `| ${lastValue} ${operator || ''}` : ''}
        </div>
        <div className="text-5xl font-headline font-light tracking-tight truncate w-full text-right overflow-hidden mt-1">
          {display}
        </div>
      </div>

      {/* Button Grid */}
      <div className="grid grid-cols-5 gap-2 h-[65%]">
        {buttons.map((btn, i) => (
          <button
            key={i}
            onClick={btn.onClick}
            className={cn(
              "flex items-center justify-center rounded-xl text-lg font-headline transition-all active:scale-95 duration-75",
              "bg-secondary/30 hover:bg-secondary/50 text-foreground border border-white/5 h-12",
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
