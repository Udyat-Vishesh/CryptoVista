import React, { useState } from 'react';
import {
  Trophy,
  Target,
  Shield,
  TrendingUp,
  Users,
  Star,
  ChevronDown,
  BarChart2,
  Clock,
  Percent,
  Scale,
  ArrowRight,
  CheckCircle,
  Award,
  Settings,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { motion } from 'framer-motion';

// ─── Data ────────────────────────────────────────────────────────────────────

const challengeTypes = [
  { id: 'instant', label: 'Instant', description: 'Start immediately' },
  { id: '1-step', label: '1 Step', description: 'Single evaluation' },
  { id: '2-step', label: '2 Step', description: 'Two-stage evaluation' },
] as const;

const modelTypes = [
  { id: 'standard', label: 'Standard', description: 'Balanced evaluation' },
  { id: 'pro', label: 'Pro', description: 'Lower profit target' },
  { id: 'elite', label: 'Elite', description: 'Higher scaling potential' },
] as const;

const accountSizes = [
  { id: '5k', label: '$5K', value: 5000, fee: 39 },
  { id: '10k', label: '$10K', value: 10000, fee: 69 },
  { id: '25k', label: '$25K', value: 25000, fee: 149 },
  { id: '50k', label: '$50K', value: 50000, fee: 299, popular: true },
  { id: '100k', label: '$100K', value: 100000, fee: 499 },
] as const;

const platforms = [
  { id: 'binance', label: 'Binance' },
  { id: 'bybit', label: 'Bybit' },
  { id: 'okx', label: 'OKX' },
  { id: 'deribit', label: 'Deribit' },
] as const;

const challengeRules = [
  { label: 'Profit Target', value: '10%', icon: Target },
  { label: 'Maximum Daily Loss', value: '5%', icon: Shield },
  { label: 'Maximum Drawdown', value: '10%', icon: TrendingUp },
  { label: 'Minimum Trading Days', value: '5', icon: Clock },
  { label: 'Profit Split', value: '80%', icon: Percent },
  { label: 'Leverage', value: 'Up to 1:20', icon: Scale },
];

const leaderboardData = [
  { rank: 1, name: 'Alex M.', country: '🇺🇸', roi: '+18.4%', profit: '+$9,200', status: 'Funded' },
  { rank: 2, name: 'Sarah K.', country: '🇬🇧', roi: '+15.7%', profit: '+$7,850', status: 'Funded' },
  { rank: 3, name: 'Rahul S.', country: '🇮🇳', roi: '+13.9%', profit: '+$6,950', status: 'Challenge' },
  { rank: 4, name: 'Daniel R.', country: '🇩🇪', roi: '+11.8%', profit: '+$5,900', status: 'Funded' },
  { rank: 5, name: 'Maya P.', country: '🇮🇳', roi: '+10.6%', profit: '+$5,300', status: 'Challenge' },
];

const faqData = [
  {
    question: 'What is a funded challenge?',
    answer:
      'A funded challenge is a simulated trading evaluation where you trade within specific risk parameters. If you meet the profit targets while staying within the rules, you qualify for a simulated funded account with a larger capital allocation.',
  },
  {
    question: 'How do I pass the challenge?',
    answer:
      'To pass the challenge, you need to reach the profit target (typically 10%) while respecting the maximum daily loss (5%) and maximum drawdown (10%) limits. You must also trade for a minimum number of trading days.',
  },
  {
    question: 'What happens after I complete the challenge?',
    answer:
      'After successfully completing the challenge, you will be allocated a simulated funded account. You can then trade with the funded capital and keep up to 80% of the simulated profits you generate.',
  },
  {
    question: 'Are these real trading accounts?',
    answer:
      'No. All challenges and funded accounts on CryptoVista are simulated environments for educational and demonstration purposes. No real money is at risk, and no real financial transactions occur.',
  },
  {
    question: 'Can I retry a challenge?',
    answer:
      'Yes, you can retry a challenge if you do not pass on your first attempt. Simply select a new challenge configuration and start again. Each attempt is independent of previous ones.',
  },
];

const planData = [
  { size: '$5K', fee: '$39', profitTarget: '10%', dailyLoss: '5%', maxDrawdown: '10%', profitSplit: '80%' },
  { size: '$10K', fee: '$69', profitTarget: '10%', dailyLoss: '5%', maxDrawdown: '10%', profitSplit: '80%' },
  { size: '$25K', fee: '$149', profitTarget: '10%', dailyLoss: '5%', maxDrawdown: '10%', profitSplit: '80%' },
  { size: '$50K', fee: '$299', profitTarget: '10%', dailyLoss: '5%', maxDrawdown: '10%', profitSplit: '80%', popular: true },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function HeroSection() {
  return (
    <section className="relative pt-24 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-background z-0" />
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-primary/10 rounded-full blur-3xl opacity-50 z-0 pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl">
          <Badge variant="outline" className="mb-6 border-primary/20 text-primary bg-primary/5">
            <Trophy className="w-3 h-3 mr-1 fill-primary" /> Professional Trading Program
          </Badge>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 leading-[1.1]">
            Funded{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              Challenges
            </span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
            Prove your trading skills through simulated crypto trading challenges and qualify for a
            funded account.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              size="lg"
              className="w-full sm:w-auto h-12 px-8 text-base"
              onClick={() => {
                document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              Start Challenge <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="w-full sm:w-auto h-12 px-8 text-base bg-background/50 backdrop-blur"
              onClick={() => {
                document.getElementById('plans')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              View Challenges
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function StatsStrip() {
  const stats = [
    { label: 'Trusted by', value: '10,000+', sub: 'Traders', icon: Users },
    { label: 'User Rating', value: '4.8/5', sub: 'Stars', icon: Star },
    { label: 'Simulated Rewards', value: '$12M+', sub: 'Distributed', icon: Award },
    { label: 'Challenges', value: '50K+', sub: 'Completed', icon: CheckCircle },
  ];

  return (
    <section className="border-y border-border/40 bg-muted/20">
      <div className="container mx-auto px-4 py-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-lg font-bold font-mono">{stat.value}</p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

interface SelectableCardProps {
  selected: boolean;
  onClick: () => void;
  label: string;
  description?: string;
  badge?: string;
}

function SelectableCard({ selected, onClick, label, description, badge }: SelectableCardProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        'relative flex flex-col items-start gap-1 rounded-lg border p-4 text-left transition-all',
        selected
          ? 'border-primary bg-primary/5 ring-1 ring-primary/30'
          : 'border-border bg-card hover:border-primary/30 hover:bg-muted/30'
      )}
    >
      {badge && (
        <Badge className="absolute -top-2.5 right-2 text-[10px] px-2 py-0.5">
          {badge}
        </Badge>
      )}
      <span className={cn('font-semibold text-sm', selected ? 'text-primary' : 'text-foreground')}>
        {label}
      </span>
      {description && (
        <span className="text-xs text-muted-foreground">{description}</span>
      )}
    </button>
  );
}

function ChallengeConfigurator() {
  const [challengeType, setChallengeType] = useState('2-step');
  const [modelType, setModelType] = useState('pro');
  const [accountSize, setAccountSize] = useState('50k');
  const [platform, setPlatform] = useState('binance');
  const [rulesExpanded, setRulesExpanded] = useState(false);

  const selectedAccount = accountSizes.find((a) => a.id === accountSize)!;
  const selectedChallenge = challengeTypes.find((c) => c.id === challengeType)!;
  const selectedModel = modelTypes.find((m) => m.id === modelType)!;
  const selectedPlatform = platforms.find((p) => p.id === platform)!;

  return (
    <section id="configurator" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Configure Your Challenge</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Select your challenge parameters and start your evaluation.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8 items-start">
          {/* LEFT – Configuration */}
          <div className="space-y-10">
            {/* Challenge Type */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Challenge Type
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {challengeTypes.map((ct) => (
                  <SelectableCard
                    key={ct.id}
                    selected={challengeType === ct.id}
                    onClick={() => setChallengeType(ct.id)}
                    label={ct.label}
                    description={ct.description}
                  />
                ))}
              </div>
            </div>

            {/* Model Type */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Model Type
              </h3>
              <div className="grid grid-cols-3 gap-3">
                {modelTypes.map((mt) => (
                  <SelectableCard
                    key={mt.id}
                    selected={modelType === mt.id}
                    onClick={() => setModelType(mt.id)}
                    label={mt.label}
                    description={mt.description}
                  />
                ))}
              </div>
            </div>

            {/* Account Size */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Account Size
              </h3>
              <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                {accountSizes.map((as_) => (
                  <SelectableCard
                    key={as_.id}
                    selected={accountSize === as_.id}
                    onClick={() => setAccountSize(as_.id)}
                    label={as_.label}
                    badge={as_.popular ? 'Most Popular' : undefined}
                  />
                ))}
              </div>
            </div>

            {/* Trading Platform */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Trading Platform
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {platforms.map((p) => (
                  <SelectableCard
                    key={p.id}
                    selected={platform === p.id}
                    onClick={() => setPlatform(p.id)}
                    label={p.label}
                  />
                ))}
              </div>
            </div>

            {/* Challenge Rules */}
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
                Challenge Rules
              </h3>
              <Card>
                <CardContent className="p-0">
                  <div className="divide-y divide-border/50">
                    {challengeRules.map((rule) => {
                      const Icon = rule.icon;
                      return (
                        <div
                          key={rule.label}
                          className="flex items-center justify-between px-5 py-4"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
                              <Icon className="w-4 h-4 text-primary" />
                            </div>
                            <span className="text-sm font-medium">{rule.label}</span>
                          </div>
                          <span className="text-sm font-mono font-semibold">{rule.value}</span>
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Customise Rules */}
            <button
              onClick={() => setRulesExpanded(!rulesExpanded)}
              className="w-full flex items-center justify-between rounded-lg border border-border bg-card p-5 hover:border-primary/30 transition-colors group"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-md bg-primary/10 flex items-center justify-center">
                  <Settings className="w-4 h-4 text-primary" />
                </div>
                <div className="text-left">
                  <p className="text-sm font-semibold">Customise Trading Rules</p>
                  <p className="text-xs text-muted-foreground">
                    Adjust your challenge parameters to match your trading style
                  </p>
                </div>
              </div>
              <ChevronDown
                className={cn(
                  'w-4 h-4 text-muted-foreground transition-transform duration-200',
                  rulesExpanded && 'rotate-180'
                )}
              />
            </button>
            {rulesExpanded && (
              <Card className="border-primary/20">
                <CardContent className="p-5">
                  <p className="text-sm text-muted-foreground">
                    Custom rule configuration is coming soon. Stay tuned for the ability to adjust
                    profit targets, drawdown limits, and leverage settings to match your individual
                    trading strategy.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>

          {/* RIGHT – Order Summary */}
          <div className="lg:sticky lg:top-24">
            <Card className="border-primary/20">
              <CardHeader className="pb-4">
                <CardTitle className="text-lg">Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Challenge Type</span>
                    <span className="font-medium">{selectedChallenge.label}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Model</span>
                    <span className="font-medium">{selectedModel.label}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Account</span>
                    <span className="font-medium">{selectedAccount.label}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Platform</span>
                    <span className="font-medium">{selectedPlatform.label}</span>
                  </div>
                </div>

                <div className="h-px bg-border" />

                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Fee</span>
                  <span className="font-mono font-medium">${selectedAccount.fee}</span>
                </div>

                <div className="h-px bg-border" />

                <div className="flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-2xl font-bold font-mono">${selectedAccount.fee}</span>
                </div>

                <Button
                  className="w-full h-12 text-base mt-4"
                  size="lg"
                  onClick={() => {
                    toast.success('Challenge Started!', {
                      description: `Your ${selectedAccount.label} ${selectedChallenge.label} challenge has been created. This is a demo.`,
                    });
                  }}
                >
                  Start Challenge <ArrowRight className="ml-2 w-4 h-4" />
                </Button>

                <p className="text-[11px] text-muted-foreground text-center leading-relaxed">
                  This is a demonstration interface. No real payment or trading account will be
                  created.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

function RewardsBanner() {
  return (
    <section className="py-12">
      <div className="container mx-auto px-4">
        <div className="relative overflow-hidden rounded-xl bg-gradient-to-r from-primary/20 via-primary/10 to-primary/20 border border-primary/20 p-8 md:p-12">
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="relative z-10 max-w-2xl">
            <p className="text-sm font-semibold text-primary mb-2">Real Traders. Real Rewards.</p>
            <h3 className="text-3xl md:text-4xl font-bold mb-3">
              $12M+ in Simulated Rewards
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Track your performance with professional-grade analytics.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      num: '01',
      title: 'Choose Your Challenge',
      description:
        'Select an account size and challenge model that fits your trading style.',
      icon: Target,
    },
    {
      num: '02',
      title: 'Complete the Challenge',
      description:
        'Trade within the defined risk parameters and reach your profit target.',
      icon: BarChart2,
    },
    {
      num: '03',
      title: 'Get Funded',
      description:
        'Successfully complete the evaluation and qualify for a simulated funded account.',
      icon: Trophy,
    },
  ];

  return (
    <section className="py-24 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl font-bold mb-4">How It Works</h2>
          <p className="text-muted-foreground">
            Three simple steps to your simulated funded trading account.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
              >
                <Card className="bg-card/50 backdrop-blur-sm border-primary/10 h-full">
                  <CardHeader>
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-xs font-mono text-primary mb-2">{step.num}</div>
                    <CardTitle className="text-xl">{step.title}</CardTitle>
                    <CardDescription className="mt-2">{step.description}</CardDescription>
                  </CardHeader>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function ChallengePlans() {
  return (
    <section id="plans" className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Challenge Plans</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Choose the evaluation that fits your trading goals.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {planData.map((plan) => (
            <Card
              key={plan.size}
              className={cn(
                'relative h-full',
                plan.popular && 'border-primary ring-1 ring-primary/30'
              )}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs px-3">
                  Most Popular
                </Badge>
              )}
              <CardHeader className="text-center pb-2">
                <CardTitle className="text-2xl">{plan.size}</CardTitle>
                <p className="text-3xl font-bold font-mono mt-2">{plan.fee}</p>
                <p className="text-xs text-muted-foreground">one-time fee</p>
              </CardHeader>
              <CardContent className="space-y-3 pt-4">
                <div className="space-y-2.5">
                  {[
                    { label: 'Profit Target', val: plan.profitTarget },
                    { label: 'Daily Loss', val: plan.dailyLoss },
                    { label: 'Max Drawdown', val: plan.maxDrawdown },
                    { label: 'Profit Split', val: plan.profitSplit },
                  ].map((row) => (
                    <div key={row.label} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">{row.label}</span>
                      <span className="font-mono font-medium">{row.val}</span>
                    </div>
                  ))}
                </div>
                <Button
                  className="w-full mt-4"
                  variant={plan.popular ? 'default' : 'outline'}
                  onClick={() => {
                    document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  Start Challenge
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}

function ProgressTracker() {
  return (
    <section className="py-20 bg-muted/20 border-y border-border/40">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Challenge Progress</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Demo view of a trader's challenge performance.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card>
            <CardContent className="p-6 space-y-6">
              {/* Top Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Current Return</p>
                  <p className="text-xl font-bold font-mono text-success">+6.3%</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Profit Target</p>
                  <p className="text-xl font-bold font-mono">10%</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Current Balance</p>
                  <p className="text-xl font-bold font-mono">$53,150</p>
                </div>
                <div className="space-y-1">
                  <p className="text-xs text-muted-foreground">Starting Balance</p>
                  <p className="text-xl font-bold font-mono">$50,000</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Progress</span>
                  <span className="font-mono font-semibold">63%</span>
                </div>
                <Progress value={63} className="h-3" />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>0%</span>
                  <span>Remaining: 3.7%</span>
                  <span>10%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function Leaderboard() {
  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <div className="flex items-center justify-center gap-2 mb-3">
            <Trophy className="w-6 h-6 text-primary" />
            <h2 className="text-3xl font-bold">Top Traders</h2>
          </div>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Our highest performing challenge participants.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <Card>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-16">Rank</TableHead>
                  <TableHead>Trader</TableHead>
                  <TableHead>Country</TableHead>
                  <TableHead className="text-right">ROI</TableHead>
                  <TableHead className="text-right">Profit</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {leaderboardData.map((trader) => (
                  <TableRow key={trader.rank}>
                    <TableCell className="font-mono font-semibold">#{trader.rank}</TableCell>
                    <TableCell className="font-medium">{trader.name}</TableCell>
                    <TableCell>{trader.country}</TableCell>
                    <TableCell className="text-right font-mono text-success">
                      {trader.roi}
                    </TableCell>
                    <TableCell className="text-right font-mono text-success">
                      {trader.profit}
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge
                        variant={trader.status === 'Funded' ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        {trader.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </Card>
        </div>
      </div>
    </section>
  );
}

function FAQSection() {
  return (
    <section className="py-20 bg-muted/30 border-y border-border">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-3">Frequently Asked Questions</h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Common questions about our funded challenge program.
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <Card>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="w-full">
                {faqData.map((item, i) => (
                  <AccordionItem key={i} value={`faq-${i}`}>
                    <AccordionTrigger className="text-left font-medium">
                      {item.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground leading-relaxed">
                      {item.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-24">
      <div className="container mx-auto px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to prove your trading skills?
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            Choose a challenge and start your journey toward a funded crypto account.
          </p>
          <Button
            size="lg"
            className="h-12 px-8 text-base"
            onClick={() => {
              document.getElementById('configurator')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Start Your Challenge <ArrowRight className="ml-2 w-4 h-4" />
          </Button>
        </div>
      </div>
    </section>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function FundedChallenges() {
  return (
    <div className="flex flex-col min-h-screen">
      <HeroSection />
      <StatsStrip />
      <ChallengeConfigurator />
      <RewardsBanner />
      <HowItWorks />
      <ChallengePlans />
      <ProgressTracker />
      <Leaderboard />
      <FAQSection />
      <FinalCTA />
    </div>
  );
}
