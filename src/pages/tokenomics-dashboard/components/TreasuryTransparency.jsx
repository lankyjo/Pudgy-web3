import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TreasuryTransparency = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const treasuryData = {
    totalValue: "$45.2M",
    tokens: "2.1B PENGU",
    eth: "12,450 ETH",
    stablecoins: "$8.5M USDC",
    lastUpdate: "2025-01-03 12:30 UTC"
  };

  const allocations = [
    {
      category: "Development",
      amount: "$18.5M",
      percentage: 41,
      color: "bg-primary",
      description: "Core development, smart contracts, and platform improvements"
    },
    {
      category: "Marketing",
      amount: "$9.2M",
      percentage: 20,
      color: "bg-penguin-belly",
      description: "Community growth, partnerships, and brand awareness"
    },
    {
      category: "Operations",
      amount: "$7.8M",
      percentage: 17,
      color: "bg-aurora-gold",
      description: "Team salaries, infrastructure, and operational costs"
    },
    {
      category: "Community Rewards",
      amount: "$6.1M",
      percentage: 14,
      color: "bg-coral-warmth",
      description: "Staking rewards, governance incentives, and community programs"
    },
    {
      category: "Reserve Fund",
      amount: "$3.6M",
      percentage: 8,
      color: "bg-penguin-gray",
      description: "Emergency fund and future opportunities"
    }
  ];

  const monthlyReports = [
    {
      month: "December 2024",
      totalSpent: "$2.8M",
      development: "$1.2M",
      marketing: "$800K",
      operations: "$500K",
      community: "$300K",
      highlights: [
        "Launched new staking interface",
        "Partnership with major NFT marketplace",
        "Community governance implementation"
      ]
    },
    {
      month: "November 2024",
      totalSpent: "$3.1M",
      development: "$1.5M",
      marketing: "$900K",
      operations: "$450K",
      community: "$250K",
      highlights: [
        "Smart contract security audit",
        "Mobile app development started",
        "Influencer partnership campaign"
      ]
    },
    {
      month: "October 2024",
      totalSpent: "$2.5M",
      development: "$1.0M",
      marketing: "$700K",
      operations: "$500K",
      community: "$300K",
      highlights: [
        "NFT marketplace integration",
        "Community events and contests",
        "Infrastructure scaling"
      ]
    }
  ];

  const tabs = [
    { id: 'overview', label: 'Overview', icon: 'PieChart' },
    { id: 'allocations', label: 'Allocations', icon: 'BarChart3' },
    { id: 'reports', label: 'Monthly Reports', icon: 'FileText' }
  ];

  return (
    <div className="bg-card rounded-xl p-6 ice-crystal-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-coral-warmth rounded-full flex items-center justify-center">
            <Icon name="Vault" size={20} className="text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">Treasury Transparency</h3>
            <p className="text-sm text-muted-foreground">Complete visibility into community funds</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-muted-foreground">Last Updated</div>
          <div className="text-sm font-medium text-foreground">{treasuryData?.lastUpdate}</div>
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
      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Treasury Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-arctic-blue rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="DollarSign" size={16} className="text-primary" />
                <span className="text-sm text-muted-foreground">Total Value</span>
              </div>
              <div className="text-2xl font-bold text-foreground">{treasuryData?.totalValue}</div>
            </div>
            <div className="bg-arctic-blue rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Coins" size={16} className="text-penguin-belly" />
                <span className="text-sm text-muted-foreground">PENGU Tokens</span>
              </div>
              <div className="text-xl font-bold text-foreground">{treasuryData?.tokens}</div>
            </div>
            <div className="bg-arctic-blue rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Zap" size={16} className="text-aurora-gold" />
                <span className="text-sm text-muted-foreground">ETH Holdings</span>
              </div>
              <div className="text-xl font-bold text-foreground">{treasuryData?.eth}</div>
            </div>
            <div className="bg-arctic-blue rounded-lg p-4">
              <div className="flex items-center space-x-2 mb-2">
                <Icon name="Shield" size={16} className="text-coral-warmth" />
                <span className="text-sm text-muted-foreground">Stablecoins</span>
              </div>
              <div className="text-xl font-bold text-foreground">{treasuryData?.stablecoins}</div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-arctic-blue rounded-lg p-4">
            <h4 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <Button variant="outline" iconName="Download" iconPosition="left" className="justify-center">
                Download Report
              </Button>
              <Button variant="outline" iconName="ExternalLink" iconPosition="left" className="justify-center">
                View on Etherscan
              </Button>
              <Button variant="outline" iconName="Bell" iconPosition="left" className="justify-center">
                Subscribe to Updates
              </Button>
            </div>
          </div>
        </div>
      )}
      {/* Allocations Tab */}
      {activeTab === 'allocations' && (
        <div className="space-y-6">
          <div className="bg-arctic-blue rounded-lg p-6">
            <h4 className="text-lg font-semibold text-foreground mb-4">Fund Allocation Breakdown</h4>
            <div className="space-y-4">
              {allocations?.map((allocation, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`w-4 h-4 rounded-full ${allocation?.color}`}></div>
                      <span className="font-medium text-foreground">{allocation?.category}</span>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-foreground">{allocation?.amount}</div>
                      <div className="text-sm text-muted-foreground">{allocation?.percentage}%</div>
                    </div>
                  </div>
                  <div className="w-full bg-ice-sheet rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full transition-all duration-500 ${allocation?.color}`}
                      style={{ width: `${allocation?.percentage}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-muted-foreground pl-7">{allocation?.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Allocation Chart Placeholder */}
          <div className="bg-arctic-blue rounded-lg p-6">
            <h4 className="text-lg font-semibold text-foreground mb-4">Visual Breakdown</h4>
            <div className="flex items-center justify-center h-64 bg-ice-sheet rounded-lg">
              <div className="text-center">
                <Icon name="PieChart" size={48} className="text-muted-foreground mx-auto mb-2" />
                <p className="text-muted-foreground">Interactive pie chart would be displayed here</p>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* Monthly Reports Tab */}
      {activeTab === 'reports' && (
        <div className="space-y-4">
          {monthlyReports?.map((report, index) => (
            <div key={index} className="bg-arctic-blue rounded-lg p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-foreground">{report?.month}</h4>
                <div className="text-right">
                  <div className="text-sm text-muted-foreground">Total Spent</div>
                  <div className="text-xl font-bold text-foreground">{report?.totalSpent}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-lg font-semibold text-foreground">{report?.development}</div>
                  <div className="text-sm text-muted-foreground">Development</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-foreground">{report?.marketing}</div>
                  <div className="text-sm text-muted-foreground">Marketing</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-foreground">{report?.operations}</div>
                  <div className="text-sm text-muted-foreground">Operations</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-semibold text-foreground">{report?.community}</div>
                  <div className="text-sm text-muted-foreground">Community</div>
                </div>
              </div>

              <div>
                <h5 className="font-medium text-foreground mb-2">Key Highlights</h5>
                <ul className="space-y-1">
                  {report?.highlights?.map((highlight, idx) => (
                    <li key={idx} className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Icon name="Check" size={14} className="text-penguin-belly" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default TreasuryTransparency;