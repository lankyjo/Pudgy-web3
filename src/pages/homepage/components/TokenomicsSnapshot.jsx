import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TokenomicsSnapshot = () => {
  const [tokenData, setTokenData] = useState({
    price: 0.0847,
    change24h: 12.34,
    marketCap: 84700000,
    volume24h: 2340000,
    stakingApr: 18.5,
    totalStaked: 45.2,
    governanceProposals: 3
  });

  const [stakingRewards, setStakingRewards] = useState([
    { period: '30 Days', apy: '15.2%', rewards: '1,247 PENGU', status: 'active' },
    { period: '90 Days', apy: '18.5%', rewards: '4,125 PENGU', status: 'active' },
    { period: '180 Days', apy: '22.1%', rewards: '9,876 PENGU', status: 'locked' },
    { period: '365 Days', apy: '28.7%', rewards: '21,543 PENGU', status: 'locked' }
  ]);

  const [governanceProposals, setGovernanceProposals] = useState([
    {
      id: 1,
      title: 'Increase Staking Rewards for Long-term Holders',
      description: 'Proposal to boost APY for 365-day staking periods to encourage long-term commitment.',
      status: 'active',
      votesFor: 15420,
      votesAgainst: 3210,
      timeLeft: '5 days',
      category: 'Tokenomics'
    },
    {
      id: 2,
      title: 'Community Treasury Allocation for Marketing',
      description: 'Allocate 2% of treasury funds for global marketing campaigns and partnerships.',
      status: 'active',
      votesFor: 12890,
      votesAgainst: 5670,
      timeLeft: '12 days',
      category: 'Treasury'
    },
    {
      id: 3,
      title: 'NFT Holder Exclusive Benefits Program',
      description: 'Create exclusive benefits for NFT holders including priority access and bonus rewards.',
      status: 'pending',
      votesFor: 0,
      votesAgainst: 0,
      timeLeft: '2 days to start',
      category: 'Community'
    }
  ]);

  useEffect(() => {
    // Simulate real-time price updates
    const interval = setInterval(() => {
      setTokenData(prev => ({
        ...prev,
        price: prev?.price + (Math.random() - 0.5) * 0.001,
        change24h: prev?.change24h + (Math.random() - 0.5) * 0.5
      }));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const formatNumber = (num) => {
    if (num >= 1000000) {
      return `$${(num / 1000000)?.toFixed(1)}M`;
    }
    if (num >= 1000) {
      return `$${(num / 1000)?.toFixed(1)}K`;
    }
    return `$${num?.toFixed(2)}`;
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-penguin-belly bg-penguin-belly/20';
      case 'locked': return 'text-aurora-gold bg-aurora-gold/20';
      case 'pending': return 'text-muted-foreground bg-muted';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Tokenomics': return 'text-primary bg-primary/20';
      case 'Treasury': return 'text-coral-warmth bg-coral-warmth/20';
      case 'Community': return 'text-penguin-belly bg-penguin-belly/20';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-arctic-blue/20 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-accent">
            $PENGU Tokenomics
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Transparent economics powering our penguin ecosystem. Stake, govern, and earn with the colony.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Token Price & Stats */}
          <div className="lg:col-span-2 space-y-6">
            {/* Price Overview */}
            <div className="bg-card rounded-2xl p-6 ice-crystal-shadow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-2xl font-bold text-foreground">$PENGU Token</h3>
                <div className="flex items-center space-x-2">
                  <div className="w-8 h-8 bg-gradient-to-r from-primary to-coral-warmth rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-sm">P</span>
                  </div>
                  <span className="font-medium text-foreground">PENGU</span>
                </div>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="text-3xl font-bold text-foreground mb-1">
                    ${tokenData?.price?.toFixed(4)}
                  </div>
                  <div className={`text-sm font-medium ${
                    tokenData?.change24h >= 0 ? 'text-penguin-belly' : 'text-coral-warmth'
                  }`}>
                    {tokenData?.change24h >= 0 ? '+' : ''}{tokenData?.change24h?.toFixed(2)}%
                  </div>
                  <div className="text-xs text-muted-foreground">24h Change</div>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {formatNumber(tokenData?.marketCap)}
                  </div>
                  <div className="text-xs text-muted-foreground">Market Cap</div>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {formatNumber(tokenData?.volume24h)}
                  </div>
                  <div className="text-xs text-muted-foreground">24h Volume</div>
                </div>

                <div className="text-center">
                  <div className="text-2xl font-bold text-foreground mb-1">
                    {tokenData?.totalStaked}%
                  </div>
                  <div className="text-xs text-muted-foreground">Total Staked</div>
                </div>
              </div>
            </div>

            {/* Staking Rewards */}
            <div className="bg-card rounded-2xl p-6 ice-crystal-shadow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-foreground">Staking Rewards</h3>
                <span className="text-sm bg-penguin-belly/20 text-penguin-belly px-3 py-1 rounded-full font-medium">
                  Up to {tokenData?.stakingApr}% APY
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {stakingRewards?.map((reward, index) => (
                  <div key={index} className="bg-muted/30 rounded-xl p-4 hover:bg-muted/50 transition-colors duration-300">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-foreground">{reward?.period}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reward?.status)}`}>
                        {reward?.status}
                      </span>
                    </div>
                    <div className="text-2xl font-bold text-primary mb-1">{reward?.apy}</div>
                    <div className="text-sm text-muted-foreground">Est. {reward?.rewards}</div>
                    
                    {/* Progress bar for staking period */}
                    <div className="mt-3">
                      <div className="w-full bg-muted rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-primary to-penguin-belly h-2 rounded-full transition-all duration-300"
                          style={{ width: `${Math.random() * 100}%` }}
                        ></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <Link to="/tokenomics-dashboard">
                  <Button
                    variant="outline"
                    iconName="TrendingUp"
                    iconPosition="left"
                    className="penguin-hover"
                  >
                    Start Staking
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Governance Proposals */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl p-6 ice-crystal-shadow">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-foreground">Governance</h3>
                <span className="text-sm bg-primary/20 text-primary px-3 py-1 rounded-full font-medium">
                  {tokenData?.governanceProposals} Active
                </span>
              </div>

              <div className="space-y-4">
                {governanceProposals?.map((proposal) => (
                  <div key={proposal?.id} className="bg-muted/30 rounded-xl p-4 hover:bg-muted/50 transition-colors duration-300">
                    <div className="flex items-start justify-between mb-2">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(proposal?.category)}`}>
                        {proposal?.category}
                      </span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(proposal?.status)}`}>
                        {proposal?.status}
                      </span>
                    </div>
                    
                    <h4 className="font-semibold text-foreground mb-2 text-sm leading-tight">
                      {proposal?.title}
                    </h4>
                    
                    <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                      {proposal?.description}
                    </p>

                    {proposal?.status === 'active' && (
                      <div className="space-y-2 mb-3">
                        <div className="flex justify-between text-xs">
                          <span className="text-penguin-belly">For: {proposal?.votesFor?.toLocaleString()}</span>
                          <span className="text-coral-warmth">Against: {proposal?.votesAgainst?.toLocaleString()}</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-1.5">
                          <div 
                            className="bg-penguin-belly h-1.5 rounded-full"
                            style={{ 
                              width: `${(proposal?.votesFor / (proposal?.votesFor + proposal?.votesAgainst)) * 100}%` 
                            }}
                          ></div>
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between text-xs">
                      <span className="text-muted-foreground flex items-center">
                        <Icon name="Clock" size={12} className="mr-1" />
                        {proposal?.timeLeft}
                      </span>
                      {proposal?.status === 'active' && (
                        <button className="text-primary hover:text-primary/80 font-medium">
                          Vote
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 text-center">
                <Link to="/tokenomics-dashboard">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Vote"
                    iconPosition="left"
                    className="penguin-hover"
                  >
                    View All Proposals
                  </Button>
                </Link>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="bg-card rounded-2xl p-6 ice-crystal-shadow">
              <h3 className="text-lg font-bold text-foreground mb-4">Quick Stats</h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Users" size={16} className="text-primary" />
                    <span className="text-sm text-muted-foreground">Token Holders</span>
                  </div>
                  <span className="font-semibold text-foreground">47,892</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Lock" size={16} className="text-penguin-belly" />
                    <span className="text-sm text-muted-foreground">Stakers</span>
                  </div>
                  <span className="font-semibold text-foreground">21,647</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Vote" size={16} className="text-coral-warmth" />
                    <span className="text-sm text-muted-foreground">Governance Voters</span>
                  </div>
                  <span className="font-semibold text-foreground">8,934</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Icon name="Coins" size={16} className="text-aurora-gold" />
                    <span className="text-sm text-muted-foreground">Circulating Supply</span>
                  </div>
                  <span className="font-semibold text-foreground">1B PENGU</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Link to="/tokenomics-dashboard">
            <Button
              variant="default"
              size="lg"
              iconName="BarChart3"
              iconPosition="left"
              className="bg-gradient-to-r from-primary to-coral-warmth hover:from-primary/90 hover:to-coral-warmth/90 penguin-waddle"
            >
              Explore Full Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TokenomicsSnapshot;