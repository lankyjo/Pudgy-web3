import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const StakingInterface = () => {
  const [activeTab, setActiveTab] = useState('token');
  const [stakeAmount, setStakeAmount] = useState('');

  const stakingData = {
    token: {
      apy: "24.5%",
      staked: "1,250,000 PENGU",
      rewards: "45,230 PENGU",
      unstakingPeriod: "7 days"
    },
    nft: {
      apy: "18.2%",
      staked: "12 NFTs",
      rewards: "2,340 PENGU",
      unstakingPeriod: "14 days"
    }
  };

  const tabs = [
    { id: 'token', label: 'Token Staking', icon: 'Coins' },
    { id: 'nft', label: 'NFT Staking', icon: 'Image' }
  ];

  return (
    <div className="bg-card rounded-xl p-6 ice-crystal-shadow">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-penguin-belly rounded-full flex items-center justify-center">
          <Icon name="Lock" size={20} className="text-white" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">Staking Center</h3>
          <p className="text-sm text-muted-foreground">Earn rewards by staking your assets</p>
        </div>
      </div>
      {/* Tab Navigation */}
      <div className="flex space-x-1 mb-6 bg-arctic-blue rounded-lg p-1">
        {tabs?.map((tab) => (
          <button
            key={tab?.id}
            onClick={() => setActiveTab(tab?.id)}
            className={`flex-1 flex items-center justify-center space-x-2 py-2 px-4 rounded-md text-sm font-medium transition-all duration-300 ${
              activeTab === tab?.id
                ? 'bg-white text-primary shadow-sm'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={tab?.icon} size={16} />
            <span>{tab?.label}</span>
          </button>
        ))}
      </div>
      {/* Staking Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Current APY</div>
          <div className="text-xl font-bold text-penguin-belly">
            {stakingData?.[activeTab]?.apy}
          </div>
        </div>
        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Your Staked</div>
          <div className="text-lg font-semibold text-foreground">
            {stakingData?.[activeTab]?.staked}
          </div>
        </div>
        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Pending Rewards</div>
          <div className="text-lg font-semibold text-foreground">
            {stakingData?.[activeTab]?.rewards}
          </div>
        </div>
        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="text-sm text-muted-foreground mb-1">Unstaking Period</div>
          <div className="text-lg font-semibold text-foreground">
            {stakingData?.[activeTab]?.unstakingPeriod}
          </div>
        </div>
      </div>
      {/* Staking Actions */}
      <div className="space-y-4">
        <div className="flex space-x-4">
          <div className="flex-1">
            <Input
              label={`Amount to Stake (${activeTab === 'token' ? 'PENGU' : 'NFTs'})`}
              type={activeTab === 'token' ? 'number' : 'number'}
              placeholder={activeTab === 'token' ? '0.00' : '1'}
              value={stakeAmount}
              onChange={(e) => setStakeAmount(e?.target?.value)}
            />
          </div>
          <div className="flex items-end">
            <Button variant="outline" className="mb-1">
              Max
            </Button>
          </div>
        </div>

        <div className="flex space-x-3">
          <Button
            variant="default"
            className="flex-1 bg-gradient-to-r from-primary to-penguin-belly"
            iconName="Plus"
            iconPosition="left"
          >
            Stake {activeTab === 'token' ? 'Tokens' : 'NFTs'}
          </Button>
          <Button
            variant="outline"
            className="flex-1"
            iconName="Minus"
            iconPosition="left"
          >
            Unstake
          </Button>
          <Button
            variant="secondary"
            iconName="Gift"
            iconPosition="left"
          >
            Claim Rewards
          </Button>
        </div>

        {/* Penguin Progress Indicator */}
        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Next Reward Distribution</span>
            <span className="text-sm font-medium text-foreground">2h 34m</span>
          </div>
          <div className="w-full bg-ice-sheet rounded-full h-2 mb-2">
            <div className="bg-gradient-to-r from-primary to-penguin-belly h-2 rounded-full penguin-waddle" style={{ width: '65%' }}></div>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-primary rounded-full flex items-center justify-center penguin-waddle">
              <span className="text-white text-xs">🐧</span>
            </div>
            <span className="text-xs text-muted-foreground">Penguin is collecting your rewards...</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StakingInterface;