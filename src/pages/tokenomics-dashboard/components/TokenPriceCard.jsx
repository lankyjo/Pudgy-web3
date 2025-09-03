import React from 'react';
import Icon from '../../../components/AppIcon';

const TokenPriceCard = () => {
  const tokenData = {
    price: "$0.0234",
    change24h: "+12.45%",
    marketCap: "$234.5M",
    volume24h: "$45.2M",
    circulatingSupply: "10.2B PENGU",
    totalSupply: "88.8B PENGU",
    holders: "125,847"
  };

  return (
    <div className="bg-card rounded-xl p-6 ice-crystal-shadow">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-br from-primary to-coral-warmth rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-lg">$P</span>
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">$PENGU Token</h3>
            <p className="text-sm text-muted-foreground">Pudgy Penguins Ecosystem</p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold text-foreground">{tokenData?.price}</div>
          <div className="text-sm text-penguin-belly font-medium">{tokenData?.change24h}</div>
        </div>
      </div>
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="TrendingUp" size={16} className="text-primary" />
            <span className="text-sm text-muted-foreground">Market Cap</span>
          </div>
          <div className="text-lg font-semibold text-foreground">{tokenData?.marketCap}</div>
        </div>

        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="BarChart3" size={16} className="text-primary" />
            <span className="text-sm text-muted-foreground">24h Volume</span>
          </div>
          <div className="text-lg font-semibold text-foreground">{tokenData?.volume24h}</div>
        </div>

        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Coins" size={16} className="text-primary" />
            <span className="text-sm text-muted-foreground">Circulating</span>
          </div>
          <div className="text-lg font-semibold text-foreground">{tokenData?.circulatingSupply}</div>
        </div>

        <div className="bg-arctic-blue rounded-lg p-4">
          <div className="flex items-center space-x-2 mb-2">
            <Icon name="Users" size={16} className="text-primary" />
            <span className="text-sm text-muted-foreground">Holders</span>
          </div>
          <div className="text-lg font-semibold text-foreground">{tokenData?.holders}</div>
        </div>
      </div>
    </div>
  );
};

export default TokenPriceCard;