import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GovernanceSection = () => {
  const [selectedProposal, setSelectedProposal] = useState(null);

  const proposals = [
    {
      id: 1,
      title: "Increase Staking Rewards for NFT Holders",
      description: "Proposal to increase NFT staking rewards from 18.2% to 22% APY to incentivize long-term holding and community participation.",
      status: "active",
      votingPower: "2,450,000 PENGU",
      votesFor: 1850000,
      votesAgainst: 320000,
      totalVotes: 2170000,
      timeLeft: "3 days",
      proposer: "PenguinDAO Core Team"
    },
    {
      id: 2,
      title: "Community Treasury Allocation for Marketing",
      description: "Allocate 5M PENGU from community treasury for Q1 2025 marketing campaigns and partnership development.",
      status: "active",
      votingPower: "2,450,000 PENGU",
      votesFor: 1200000,
      votesAgainst: 800000,
      totalVotes: 2000000,
      timeLeft: "5 days",
      proposer: "Marketing Committee"
    },
    {
      id: 3,
      title: "New Penguin Character Design Contest",
      description: "Launch community contest for new penguin character designs with 100,000 PENGU prize pool.",
      status: "passed",
      votingPower: "2,450,000 PENGU",
      votesFor: 2100000,
      votesAgainst: 150000,
      totalVotes: 2250000,
      timeLeft: "Ended",
      proposer: "Community Council"
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-penguin-belly bg-penguin-belly/10';
      case 'passed': return 'text-primary bg-primary/10';
      case 'rejected': return 'text-error bg-error/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getVotePercentage = (votes, total) => {
    return total > 0 ? Math.round((votes / total) * 100) : 0;
  };

  return (
    <div className="bg-card rounded-xl p-6 ice-crystal-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-aurora-gold rounded-full flex items-center justify-center">
            <Icon name="Vote" size={20} className="text-deep-ocean" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">Governance Center</h3>
            <p className="text-sm text-muted-foreground">Shape the future of Pudgy Penguins</p>
          </div>
        </div>
        <Button variant="outline" iconName="Plus" iconPosition="left">
          Create Proposal
        </Button>
      </div>
      {/* Voting Power Display */}
      <div className="bg-arctic-blue rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-muted-foreground mb-1">Your Voting Power</div>
            <div className="text-2xl font-bold text-foreground">2,450,000 PENGU</div>
            <div className="text-sm text-penguin-belly">Based on staked tokens & NFTs</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground mb-1">Participation Rate</div>
            <div className="text-xl font-semibold text-foreground">87.3%</div>
            <div className="text-sm text-muted-foreground">Last 30 days</div>
          </div>
        </div>
      </div>
      {/* Proposals List */}
      <div className="space-y-4">
        {proposals?.map((proposal) => (
          <div key={proposal?.id} className="bg-arctic-blue rounded-lg p-4 hover:bg-ice-sheet transition-colors duration-300">
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h4 className="text-lg font-semibold text-foreground">{proposal?.title}</h4>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(proposal?.status)}`}>
                    {proposal?.status?.charAt(0)?.toUpperCase() + proposal?.status?.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{proposal?.description}</p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>By {proposal?.proposer}</span>
                  <span>•</span>
                  <span>{proposal?.timeLeft} remaining</span>
                </div>
              </div>
            </div>

            {/* Voting Progress */}
            <div className="space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted-foreground">Voting Progress</span>
                <span className="text-foreground font-medium">
                  {proposal?.totalVotes?.toLocaleString()} / {proposal?.votingPower?.replace(' PENGU', '')?.replace(',', '')} votes
                </span>
              </div>
              
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-penguin-belly rounded-full"></div>
                    <span className="text-sm text-foreground">For</span>
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {getVotePercentage(proposal?.votesFor, proposal?.totalVotes)}% ({proposal?.votesFor?.toLocaleString()})
                  </span>
                </div>
                <div className="w-full bg-ice-sheet rounded-full h-2">
                  <div 
                    className="bg-penguin-belly h-2 rounded-full transition-all duration-500"
                    style={{ width: `${getVotePercentage(proposal?.votesFor, proposal?.totalVotes)}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-coral-warmth rounded-full"></div>
                    <span className="text-sm text-foreground">Against</span>
                  </div>
                  <span className="text-sm font-medium text-foreground">
                    {getVotePercentage(proposal?.votesAgainst, proposal?.totalVotes)}% ({proposal?.votesAgainst?.toLocaleString()})
                  </span>
                </div>
                <div className="w-full bg-ice-sheet rounded-full h-2">
                  <div 
                    className="bg-coral-warmth h-2 rounded-full transition-all duration-500"
                    style={{ width: `${getVotePercentage(proposal?.votesAgainst, proposal?.totalVotes)}%` }}
                  ></div>
                </div>
              </div>
            </div>

            {/* Voting Actions */}
            {proposal?.status === 'active' && (
              <div className="flex space-x-3 mt-4">
                <Button
                  variant="default"
                  size="sm"
                  className="flex-1 bg-penguin-belly hover:bg-penguin-belly/90"
                  iconName="ThumbsUp"
                  iconPosition="left"
                >
                  Vote For
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="flex-1 border-coral-warmth text-coral-warmth hover:bg-coral-warmth hover:text-white"
                  iconName="ThumbsDown"
                  iconPosition="left"
                >
                  Vote Against
                </Button>
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="ExternalLink"
                >
                  Details
                </Button>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 mt-6">
        <div className="bg-arctic-blue rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-foreground mb-1">23</div>
          <div className="text-sm text-muted-foreground">Active Proposals</div>
        </div>
        <div className="bg-arctic-blue rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-foreground mb-1">156</div>
          <div className="text-sm text-muted-foreground">Total Proposals</div>
        </div>
        <div className="bg-arctic-blue rounded-lg p-4 text-center">
          <div className="text-2xl font-bold text-foreground mb-1">89.2%</div>
          <div className="text-sm text-muted-foreground">Avg Participation</div>
        </div>
      </div>
    </div>
  );
};

export default GovernanceSection;