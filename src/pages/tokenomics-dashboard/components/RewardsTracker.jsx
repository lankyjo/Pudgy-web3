import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RewardsTracker = () => {
  const [timeframe, setTimeframe] = useState('30d');

  const userRewards = {
    totalEarned: "12,450 PENGU",
    totalValue: "$291.23",
    stakingRewards: "8,230 PENGU",
    governanceRewards: "2,100 PENGU",
    communityRewards: "2,120 PENGU",
    projectedAnnual: "45,680 PENGU",
    nextClaim: "2h 15m"
  };

  const rewardHistory = [
    {
      date: "2025-01-03",
      type: "Staking",
      amount: "234 PENGU",
      value: "$5.48",
      status: "claimed",
      txHash: "0x1234...5678"
    },
    {
      date: "2025-01-02",
      type: "Governance",
      amount: "150 PENGU",
      value: "$3.51",
      status: "claimed",
      txHash: "0x2345...6789"
    },
    {
      date: "2025-01-01",
      type: "Community",
      amount: "89 PENGU",
      value: "$2.08",
      status: "claimed",
      txHash: "0x3456...7890"
    },
    {
      date: "2024-12-31",
      type: "Staking",
      amount: "267 PENGU",
      value: "$6.25",
      status: "pending",
      txHash: null
    },
    {
      date: "2024-12-30",
      type: "Governance",
      amount: "200 PENGU",
      value: "$4.68",
      status: "claimed",
      txHash: "0x4567...8901"
    }
  ];

  const activities = [
    {
      type: "Staking",
      description: "Token staking rewards",
      apy: "24.5%",
      earned: "8,230 PENGU",
      icon: "Lock",
      color: "text-primary bg-primary/10"
    },
    {
      type: "Governance",
      description: "Voting participation rewards",
      apy: "8.2%",
      earned: "2,100 PENGU",
      icon: "Vote",
      color: "text-aurora-gold bg-aurora-gold/10"
    },
    {
      type: "Community",
      description: "Community engagement rewards",
      apy: "12.1%",
      earned: "2,120 PENGU",
      icon: "Users",
      color: "text-penguin-belly bg-penguin-belly/10"
    }
  ];

  const timeframes = [
    { value: '7d', label: '7 Days' },
    { value: '30d', label: '30 Days' },
    { value: '90d', label: '90 Days' },
    { value: '1y', label: '1 Year' }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'claimed': return 'text-penguin-belly bg-penguin-belly/10';
      case 'pending': return 'text-aurora-gold bg-aurora-gold/10';
      case 'failed': return 'text-coral-warmth bg-coral-warmth/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'Staking': return 'Lock';
      case 'Governance': return 'Vote';
      case 'Community': return 'Users';
      default: return 'Gift';
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 ice-crystal-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-penguin-belly rounded-full flex items-center justify-center">
            <Icon name="Gift" size={20} className="text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">Rewards Tracker</h3>
            <p className="text-sm text-muted-foreground">Track your earnings and rewards</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          {timeframes?.map((tf) => (
            <button
              key={tf?.value}
              onClick={() => setTimeframe(tf?.value)}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-all duration-300 ${
                timeframe === tf?.value
                  ? 'bg-primary text-primary-foreground'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              {tf?.label}
            </button>
          ))}
        </div>
      </div>
      {/* Rewards Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-penguin-belly" />
            <span className="text-sm text-muted-foreground">Total Earned</span>
          </div>
          <div className="text-xl font-bold text-foreground">{userRewards?.totalEarned}</div>
          <div className="text-sm text-muted-foreground">{userRewards?.totalValue}</div>
        </div>

        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Calendar" size={16} className="text-primary" />
            <span className="text-sm text-muted-foreground">Projected Annual</span>
          </div>
          <div className="text-xl font-bold text-foreground">{userRewards?.projectedAnnual}</div>
          <div className="text-sm text-penguin-belly">Based on current rates</div>
        </div>

        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Clock" size={16} className="text-aurora-gold" />
            <span className="text-sm text-muted-foreground">Next Claim</span>
          </div>
          <div className="text-xl font-bold text-foreground">{userRewards?.nextClaim}</div>
          <div className="text-sm text-muted-foreground">Auto-claim available</div>
        </div>

        <div className="bg-arctic-blue rounded-lg p-4">
          <Button
            variant="default"
            fullWidth
            className="bg-gradient-to-r from-penguin-belly to-aurora-gold hover:from-penguin-belly/90 hover:to-aurora-gold/90"
            iconName="Download"
            iconPosition="left"
          >
            Claim All
          </Button>
        </div>
      </div>
      {/* Reward Activities */}
      <div className="grid lg:grid-cols-2 gap-6 mb-6">
        <div className="bg-arctic-blue rounded-lg p-6">
          <h4 className="text-lg font-semibold text-foreground mb-4">Reward Sources</h4>
          <div className="space-y-4">
            {activities?.map((activity, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-ice-sheet rounded-lg">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${activity?.color}`}>
                    <Icon name={activity?.icon} size={18} />
                  </div>
                  <div>
                    <div className="font-medium text-foreground">{activity?.type}</div>
                    <div className="text-sm text-muted-foreground">{activity?.description}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-semibold text-foreground">{activity?.earned}</div>
                  <div className="text-sm text-penguin-belly">{activity?.apy} APY</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Penguin Reward Collector */}
        <div className="bg-arctic-blue rounded-lg p-6">
          <h4 className="text-lg font-semibold text-foreground mb-4">Penguin Collector Status</h4>
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-penguin-belly rounded-full flex items-center justify-center mx-auto mb-4 penguin-waddle">
              <span className="text-4xl">🐧</span>
            </div>
            <div className="text-xl font-bold text-foreground mb-2">Expert Collector</div>
            <div className="text-sm text-muted-foreground mb-4">Level 7 • 89% to next level</div>
            
            <div className="w-full bg-ice-sheet rounded-full h-3 mb-4">
              <div className="bg-gradient-to-r from-primary to-penguin-belly h-3 rounded-full" style={{ width: '89%' }}></div>
            </div>
            
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <div className="font-medium text-foreground">Streak</div>
                <div className="text-penguin-belly">45 days</div>
              </div>
              <div>
                <div className="font-medium text-foreground">Multiplier</div>
                <div className="text-aurora-gold">2.3x</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Recent Rewards History */}
      <div className="bg-arctic-blue rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-lg font-semibold text-foreground">Recent Rewards</h4>
          <Button variant="outline" size="sm" iconName="ExternalLink">
            View All
          </Button>
        </div>
        
        <div className="space-y-3">
          {rewardHistory?.slice(0, 5)?.map((reward, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-ice-sheet rounded-lg hover:bg-background transition-colors duration-200">
              <div className="flex items-center space-x-3">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                  <Icon name={getTypeIcon(reward?.type)} size={16} className="text-primary" />
                </div>
                <div>
                  <div className="font-medium text-foreground">{reward?.type} Reward</div>
                  <div className="text-sm text-muted-foreground">{reward?.date}</div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <div className="font-semibold text-foreground">{reward?.amount}</div>
                  <div className="text-sm text-muted-foreground">{reward?.value}</div>
                </div>
                
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(reward?.status)}`}>
                  {reward?.status?.charAt(0)?.toUpperCase() + reward?.status?.slice(1)}
                </span>
                
                {reward?.txHash && (
                  <Button variant="ghost" size="icon" className="w-8 h-8">
                    <Icon name="ExternalLink" size={14} />
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RewardsTracker;