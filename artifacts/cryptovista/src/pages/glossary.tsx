import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Search, BookOpen } from 'lucide-react';

const TERMS = [
  { term: "Blockchain", definition: "A distributed, immutable ledger that records transactions across a network of computers. It is the underlying technology behind cryptocurrencies." },
  { term: "Hash Rate", definition: "The total computational power being used to mine and process transactions on a Proof-of-Work blockchain, like Bitcoin. Higher hash rates mean greater network security." },
  { term: "Mining", definition: "The process by which new cryptocurrency coins are created and transactions are verified and added to the blockchain." },
  { term: "Gas Fees", definition: "Fees paid by users to compensate for the computing energy required to process and validate transactions on the Ethereum blockchain." },
  { term: "DAO", definition: "Decentralized Autonomous Organization. An organization represented by rules encoded as a computer program that is transparent, controlled by the organization members and not influenced by a central government." },
  { term: "TVL", definition: "Total Value Locked. The overall value of crypto assets deposited in a decentralized finance (DeFi) protocol or smart contract." },
  { term: "DEX", definition: "Decentralized Exchange. A peer-to-peer marketplace where transactions occur directly between crypto traders, fulfilling one of crypto's core possibilities: fostering financial transactions that aren't officiated by banks or brokers." },
  { term: "CEX", definition: "Centralized Exchange. A platform operated by a central organization that facilitates the buying and selling of cryptocurrency (e.g., Binance, Coinbase)." },
  { term: "DeFi", definition: "Decentralized Finance. An umbrella term for financial services on public blockchains, primarily Ethereum." },
  { term: "NFT", definition: "Non-Fungible Token. A cryptographic asset on a blockchain with unique identification codes and metadata that distinguish it from another. Unlike cryptocurrencies, they cannot be traded or exchanged at equivalency." },
  { term: "Layer 1", definition: "A base blockchain network (like Bitcoin, Ethereum, Solana) that processes and finalizes transactions on its own network." },
  { term: "Layer 2", definition: "A secondary framework or protocol built on top of an existing blockchain system (Layer 1) to increase its scaling and speed (e.g., Arbitrum, Optimism, Lightning Network)." },
  { term: "Staking", definition: "The process of locking up crypto holdings to obtain rewards or earn interest, generally on networks that use a Proof-of-Stake consensus mechanism." },
  { term: "Yield Farming", definition: "The practice of staking or lending crypto assets in order to generate high returns or rewards in the form of additional cryptocurrency." },
  { term: "Liquidity Pool", definition: "A crowdsourced pool of cryptocurrencies or tokens locked in a smart contract that is used to facilitate trades between the assets on a decentralized exchange." },
  { term: "AMM", definition: "Automated Market Maker. A system that provides liquidity to the exchange it operates in through automated trading." },
  { term: "Smart Contract", definition: "Self-executing contracts with the terms of the agreement directly written into lines of code." },
  { term: "Wallet", definition: "A software program or physical device that allows users to store and manage their cryptocurrency keys and assets." },
  { term: "Private Key", definition: "A sophisticated form of cryptography that allows a user to access their cryptocurrency. Never share this with anyone." },
  { term: "Public Key", definition: "A cryptographic code that allows a user to receive cryptocurrency into their account. Similar to a bank account number." },
  { term: "Seed Phrase", definition: "A list of words which store all the information needed to recover Bitcoin or other crypto funds on-chain." },
  { term: "Cold Storage", definition: "Keeping cryptocurrency tokens offline, which means they are completely isolated from internet access." },
  { term: "Hot Wallet", definition: "A cryptocurrency wallet that is connected to the internet, making it more convenient but potentially more vulnerable to hacks." },
  { term: "HODL", definition: "Hold On for Dear Life. A slang term and internet meme used in the crypto community to indicate holding onto assets rather than selling." },
  { term: "FOMO", definition: "Fear Of Missing Out. The feeling of apprehension that one is either not in-the-know or missing out on a profitable investment opportunity." },
  { term: "FUD", definition: "Fear, Uncertainty, and Doubt. A strategy to influence perception of certain cryptocurrencies or the cryptocurrency market in general by spreading negative, misleading, or false information." },
  { term: "ATH", definition: "All-Time High. The highest price a specific cryptocurrency has ever reached." },
  { term: "ATL", definition: "All-Time Low. The lowest price a specific cryptocurrency has ever reached." },
  { term: "Market Cap", definition: "The total value of all coins that have been mined. It's calculated by multiplying the number of coins in circulation by the current market price of a single coin." },
  { term: "Circulating Supply", definition: "The best approximation of the number of coins that are circulating in the market and in the general public's hands." },
  { term: "Total Supply", definition: "The total amount of coins in existence right now (minus any coins that have been verifiably burned)." },
  { term: "Max Supply", definition: "The maximum amount of coins that will ever exist in the lifetime of the cryptocurrency." },
  { term: "FDV", definition: "Fully Diluted Valuation. The market capitalization of a project if the maximum supply was in circulation at the current price." },
  { term: "Tokenomics", definition: "The study of the economics of crypto tokens or cryptocurrencies, evaluating things like their supply and demand characteristics." },
  { term: "Whitepaper", definition: "An informational document issued by a crypto project to promote or highlight the features of a solution, product, or service that it offers." },
  { term: "Airdrop", definition: "A marketing stunt that involves sending coins or tokens to wallet addresses in order to promote awareness of a new virtual currency." },
  { term: "Fork", definition: "When a blockchain splits into two different paths forward. Can be a soft fork or a hard fork." },
  { term: "Hard Fork", definition: "A radical change to a network's protocol that makes previously invalid blocks and transactions valid, or vice-versa. Requires all nodes to upgrade to the latest protocol software." },
  { term: "Soft Fork", definition: "A change to the software protocol where only previously valid transactions are made invalid. Backward compatible." },
  { term: "Consensus", definition: "When a majority of participants in a network agree on the validity of a transaction." },
  { term: "Proof of Work", definition: "A consensus mechanism requiring miners to solve complex mathematical problems to validate transactions and create new blocks." },
  { term: "Proof of Stake", definition: "A consensus mechanism where block creators are chosen based on the amount of cryptocurrency they hold and are willing to 'stake' as collateral." },
  { term: "Validator", definition: "A participant in a Proof of Stake network responsible for verifying transactions and creating new blocks." },
  { term: "Node", definition: "A computer connected to a cryptocurrency network that supports the network by validating and relaying transactions." },
  { term: "Mempool", definition: "The waiting room for unconfirmed transactions before they are picked up by miners and included in a block." },
  { term: "Blockchain Explorer", definition: "A search engine that allows users to browse a blockchain and find specific transactions, addresses, blocks, and other data." },
  { term: "dApp", definition: "Decentralized Application. An application built on a decentralized network that combines a smart contract and a frontend user interface." },
  { term: "Web3", definition: "The idea of a new iteration of the World Wide Web which incorporates concepts such as decentralization, blockchain technologies, and token-based economics." },
  { term: "Oracle", definition: "A service that supplies smart contracts with data from the outside world." },
  { term: "Bridge", definition: "A protocol connecting two economically and technologically separate blockchains to enable interactions between them." },
  { term: "Slippage", definition: "The difference between the expected price of a trade and the price at which the trade is executed." },
  { term: "Impermanent Loss", definition: "The temporary loss of funds occasionally experienced by liquidity providers due to volatility in a trading pair." },
  { term: "Liquidation", definition: "When a trader's leveraged position is forcibly closed by the exchange due to a partial or total loss of their initial margin." },
  { term: "Leverage", definition: "Using borrowed capital to trade crypto assets to multiply potential returns (while also multiplying potential losses)." },
  { term: "Futures", definition: "A financial contract to buy or sell a specific cryptocurrency at a predetermined price at a specified time in the future." },
  { term: "Perpetuals", definition: "A type of futures contract that doesn't have an expiration date." },
  { term: "Funding Rate", definition: "Periodic payments made to short or long traders based on the difference between perpetual contract markets and spot prices." },
  { term: "Open Interest", definition: "The total number of outstanding derivative contracts that have not been settled for an asset." },
  { term: "Order Book", definition: "An electronic list of buy and sell orders for a specific financial instrument organized by price level." },
  { term: "Bid/Ask Spread", definition: "The difference between the highest price a buyer is willing to pay (bid) and the lowest price a seller is willing to accept (ask)." }
].sort((a, b) => a.term.localeCompare(b.term));

export default function Glossary() {
  const [search, setSearch] = useState('');

  const filteredTerms = TERMS.filter(t => 
    t.term.toLowerCase().includes(search.toLowerCase()) || 
    t.definition.toLowerCase().includes(search.toLowerCase())
  );

  // Group terms by first letter for easier navigation
  const groupedTerms = filteredTerms.reduce((acc, current) => {
    const letter = current.term[0].toUpperCase();
    if (!acc[letter]) acc[letter] = [];
    acc[letter].push(current);
    return acc;
  }, {} as Record<string, typeof TERMS>);

  return (
    <div className="container mx-auto px-4 py-8 max-w-5xl">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-8">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Crypto Glossary</h1>
            <p className="text-muted-foreground">The ultimate reference for Web3 terminology.</p>
          </div>
        </div>
        
        <div className="relative w-full md:w-80">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input 
            placeholder="Search terms or definitions..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-9 h-12 bg-card border-muted-foreground/20 text-base"
          />
        </div>
      </div>

      {filteredTerms.length === 0 ? (
        <div className="text-center py-20 bg-card rounded-lg border border-dashed">
          <BookOpen className="w-12 h-12 text-muted-foreground mx-auto mb-4 opacity-30" />
          <h3 className="text-xl font-semibold mb-2">No terms found</h3>
          <p className="text-muted-foreground">Try a different search term.</p>
        </div>
      ) : (
        <div className="space-y-12">
          {Object.entries(groupedTerms).sort().map(([letter, terms]) => (
            <div key={letter} className="relative">
              <div className="sticky top-[72px] bg-background/95 backdrop-blur py-2 z-10 mb-4 border-b">
                <h2 className="text-2xl font-bold text-primary">{letter}</h2>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {terms.map((item) => (
                  <Card key={item.term} className="bg-card/50 backdrop-blur-sm hover:border-primary/40 transition-colors">
                    <CardContent className="p-5">
                      <h3 className="text-lg font-bold mb-2 text-foreground">{item.term}</h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {item.definition}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
