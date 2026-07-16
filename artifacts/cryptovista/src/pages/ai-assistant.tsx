import React, { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MessageSquare, Send, Sparkles, User, Zap, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

type Message = {
  id: string;
  role: 'user' | 'assistant';
  content: string;
};

const SUGGESTED_PROMPTS = [
  "Explain Bitcoin like I'm 5",
  "What is the difference between PoW and PoS?",
  "How does a Liquidity Pool work?",
  "Analyze current market sentiment"
];

// Mock responses for the static prototype
const MOCK_RESPONSES: Record<string, string> = {
  "explain bitcoin like i'm 5": "Imagine you and your friends use a magical notebook to keep track of who owes who candy. Everyone has a copy of the exact same notebook, and whenever someone trades candy, they shout it out so everyone can write it down. No one can cheat because if one person writes a fake trade, everyone else's notebook will prove them wrong. Bitcoin is just like that magical notebook, but for digital money instead of candy!",
  "what is the difference between pow and pos?": "Proof of Work (PoW) and Proof of Stake (PoS) are two different ways blockchain networks agree on what is true.\n\n**Proof of Work (Bitcoin)** requires miners to use powerful computers to solve complex math puzzles. The first to solve it gets to add the next block and earns a reward. It's highly secure but uses a lot of electricity.\n\n**Proof of Stake (Ethereum)** requires validators to 'lock up' (stake) their own crypto as collateral. The network randomly selects a validator to create the next block. If they lie, they lose their staked money. It uses 99% less energy than PoW.",
  "how does a liquidity pool work?": "A liquidity pool is a smart contract containing a pile of two different tokens (like ETH and USDC) locked by users (Liquidity Providers). \n\nInstead of matching buyers and sellers like a traditional exchange, traders buy and sell directly against this pool. An algorithm (Automated Market Maker) adjusts the price automatically: as you buy more ETH from the pool, ETH becomes scarcer in the pool and its price goes up.\n\nProviders earn trading fees as a reward for supplying the tokens.",
  "analyze current market sentiment": "Based on my analysis of current market data, fear & greed index, and recent news:\n\nThe current sentiment is cautiously optimistic (Bullish-leaning Neutral). We're seeing strong accumulation in top-tier assets (BTC, ETH) by institutional addresses, while retail engagement remains muted. \n\nFunding rates on major exchanges are slightly positive but not overheated, suggesting organic spot-driven growth rather than excessive leverage. Resistance levels around key psychological barriers are holding for now, but on-chain volume profiles suggest buying pressure is absorbing selling overhead.",
  "default": "That's an interesting question about crypto. As an AI assistant for CryptoVista, I can analyze market data, explain complex Web3 concepts, and review tokenomics. Could you provide a bit more context so I can give you a more specific answer?"
};

export default function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init',
      role: 'assistant',
      content: "Hello! I'm Vista, your crypto intelligence assistant. I can explain complex concepts, analyze market trends, or help you navigate the platform. What would you like to know?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = (text: string = input) => {
    if (!text.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim()
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate network delay
    setTimeout(() => {
      const query = text.toLowerCase();
      let responseContent = MOCK_RESPONSES.default;
      
      for (const [key, value] of Object.entries(MOCK_RESPONSES)) {
        if (query.includes(key.replace('?', ''))) {
          responseContent = value;
          break;
        }
      }

      const assistantMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: responseContent
      };

      setMessages(prev => [...prev, assistantMsg]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl h-[calc(100vh-140px)] flex flex-col">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
          <Sparkles className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Vista AI</h1>
          <p className="text-muted-foreground">Your personal crypto research assistant.</p>
        </div>
        <Badge variant="outline" className="ml-auto bg-primary/5 text-primary border-primary/20">Powered by LLM</Badge>
      </div>

      <Card className="flex-1 flex flex-col overflow-hidden bg-card/50 backdrop-blur-sm border-primary/10 shadow-lg">
        <ScrollArea className="flex-1 p-4" ref={scrollRef}>
          <div className="space-y-6 pb-4">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={cn(
                  "flex gap-4 max-w-[85%]",
                  msg.role === 'user' ? "ml-auto flex-row-reverse" : ""
                )}
              >
                <Avatar className={cn(
                  "w-8 h-8 flex-shrink-0 mt-1",
                  msg.role === 'assistant' ? "bg-primary text-primary-foreground" : "bg-muted"
                )}>
                  {msg.role === 'assistant' ? <Zap className="w-4 h-4" /> : <User className="w-4 h-4" />}
                </Avatar>
                
                <div className={cn(
                  "rounded-2xl px-5 py-3.5 text-sm leading-relaxed",
                  msg.role === 'user' 
                    ? "bg-primary text-primary-foreground rounded-tr-sm" 
                    : "bg-muted/50 border border-border/50 rounded-tl-sm whitespace-pre-wrap"
                )}>
                  {msg.content}
                </div>
              </div>
            ))}
            
            {isTyping && (
              <div className="flex gap-4 max-w-[85%]">
                <Avatar className="w-8 h-8 flex-shrink-0 mt-1 bg-primary text-primary-foreground">
                  <Zap className="w-4 h-4" />
                </Avatar>
                <div className="bg-muted/50 border border-border/50 rounded-2xl rounded-tl-sm px-5 py-4 flex gap-1.5 items-center">
                  <div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '0ms' }} />
                  <div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '150ms' }} />
                  <div className="w-2 h-2 rounded-full bg-primary/50 animate-bounce" style={{ animationDelay: '300ms' }} />
                </div>
              </div>
            )}
          </div>
        </ScrollArea>
        
        <div className="p-4 border-t bg-card">
          {messages.length === 1 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {SUGGESTED_PROMPTS.map((prompt, i) => (
                <Button 
                  key={i} 
                  variant="outline" 
                  size="sm" 
                  className="rounded-full bg-background/50 hover:bg-primary/10 hover:text-primary text-xs h-8 border-dashed"
                  onClick={() => handleSend(prompt)}
                >
                  {prompt}
                  <ArrowRight className="w-3 h-3 ml-1.5 opacity-50" />
                </Button>
              ))}
            </div>
          )}
          
          <form 
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
            className="relative flex items-center"
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about crypto, markets, or specific coins..."
              className="pr-12 py-6 text-base bg-background shadow-inner border-primary/20 focus-visible:ring-primary/30"
              disabled={isTyping}
            />
            <Button 
              type="submit" 
              size="icon" 
              disabled={!input.trim() || isTyping}
              className="absolute right-2 h-9 w-9 rounded-lg"
            >
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
