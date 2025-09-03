import React from 'react';
import Header from '../../components/ui/Header';
import TokenPriceCard from './components/TokenPriceCard';
import StakingInterface from './components/StakingInterface';
import GovernanceSection from './components/GovernanceSection';
import EducationModule from './components/EducationModule';
import TreasuryTransparency from './components/TreasuryTransparency';
import RewardsTracker from './components/RewardsTracker';

const TokenomicsDashboard = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-penguin-belly/5 to-aurora-gold/5 py-12">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="text-center mb-8">
              <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4 font-accent">
                Tokenomics Dashboard
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Complete transparency into $PENGU token mechanics with real-time analytics, 
                staking rewards, and governance participation. Your gateway to the Pudgy Penguins economy.
              </p>
            </div>
            
            {/* Quick Stats */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 text-center ice-crystal-shadow">
                <div className="text-2xl font-bold text-foreground">$0.0234</div>
                <div className="text-sm text-muted-foreground">Token Price</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 text-center ice-crystal-shadow">
                <div className="text-2xl font-bold text-foreground">24.5%</div>
                <div className="text-sm text-muted-foreground">Staking APY</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 text-center ice-crystal-shadow">
                <div className="text-2xl font-bold text-foreground">125K</div>
                <div className="text-sm text-muted-foreground">Holders</div>
              </div>
              <div className="bg-card/50 backdrop-blur-sm rounded-lg p-4 text-center ice-crystal-shadow">
                <div className="text-2xl font-bold text-foreground">$45.2M</div>
                <div className="text-sm text-muted-foreground">Treasury</div>
              </div>
            </div>
          </div>
        </section>

        {/* Main Dashboard Content */}
        <section className="py-12">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="space-y-8">
              {/* Token Price & Market Data */}
              <TokenPriceCard />

              {/* Staking & Rewards Row */}
              <div className="grid lg:grid-cols-2 gap-8">
                <StakingInterface />
                <RewardsTracker />
              </div>

              {/* Governance Section */}
              <GovernanceSection />

              {/* Education & Treasury Row */}
              <div className="grid lg:grid-cols-2 gap-8">
                <EducationModule />
                <TreasuryTransparency />
              </div>
            </div>
          </div>
        </section>

        {/* Security & Trust Section */}
        <section className="bg-arctic-blue py-12">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-4">Security & Trust</h2>
              <p className="text-lg text-muted-foreground">
                Your security is our priority. All smart contracts are audited and verified.
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-card rounded-xl p-6 text-center ice-crystal-shadow">
                <div className="w-16 h-16 bg-penguin-belly rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🛡️</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Smart Contract Audits</h3>
                <p className="text-muted-foreground mb-4">
                  Audited by leading security firms including CertiK and ConsenSys Diligence
                </p>
                <button className="text-primary hover:text-primary/80 font-medium">
                  View Audit Reports →
                </button>
              </div>
              
              <div className="bg-card rounded-xl p-6 text-center ice-crystal-shadow">
                <div className="w-16 h-16 bg-aurora-gold rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">🔍</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Blockchain Verification</h3>
                <p className="text-muted-foreground mb-4">
                  All transactions and smart contracts are publicly verifiable on Ethereum
                </p>
                <button className="text-primary hover:text-primary/80 font-medium">
                  View on Etherscan →
                </button>
              </div>
              
              <div className="bg-card rounded-xl p-6 text-center ice-crystal-shadow">
                <div className="w-16 h-16 bg-coral-warmth rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-2xl">📊</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">Risk Assessment</h3>
                <p className="text-muted-foreground mb-4">
                  Comprehensive risk analysis and monitoring tools for informed decisions
                </p>
                <button className="text-primary hover:text-primary/80 font-medium">
                  View Risk Report →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-deep-ocean text-white py-12">
          <div className="max-w-7xl mx-auto px-4 lg:px-6">
            <div className="text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-12 h-12 bg-gradient-to-br from-primary to-coral-warmth rounded-full flex items-center justify-center penguin-hover">
                  <span className="text-2xl">🐧</span>
                </div>
                <h3 className="text-2xl font-bold font-accent">Pudgy Penguins Hub</h3>
              </div>
              <p className="text-penguin-gray mb-6 max-w-2xl mx-auto">
                Building the future of community-driven tokenomics, one waddle at a time. 
                Join our colony and be part of the most adorable DeFi revolution.
              </p>
              <div className="flex items-center justify-center space-x-6">
                <button className="text-penguin-gray hover:text-white transition-colors duration-300">
                  Discord
                </button>
                <button className="text-penguin-gray hover:text-white transition-colors duration-300">
                  Twitter
                </button>
                <button className="text-penguin-gray hover:text-white transition-colors duration-300">
                  Telegram
                </button>
                <button className="text-penguin-gray hover:text-white transition-colors duration-300">
                  Medium
                </button>
              </div>
              <div className="mt-8 pt-8 border-t border-penguin-gray/20">
                <p className="text-penguin-gray text-sm">
                  © {new Date()?.getFullYear()} Pudgy Penguins Hub. All rights reserved. 
                  Built with ❄️ by the community, for the community.
                </p>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default TokenomicsDashboard;