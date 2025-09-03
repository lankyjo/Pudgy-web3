import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PenguinDetailModal = ({ penguin, isOpen, onClose, onFavorite, onShare }) => {
  const [activeTab, setActiveTab] = useState('details');
  const [isFavorited, setIsFavorited] = useState(penguin?.isFavorited || false);

  if (!isOpen || !penguin) return null;

  const handleFavorite = () => {
    setIsFavorited(!isFavorited);
    onFavorite(penguin?.id, !isFavorited);
  };

  const handleShare = () => {
    onShare(penguin);
  };

  const tabs = [
    { id: 'details', label: 'Details', icon: 'Info' },
    { id: 'traits', label: 'Traits', icon: 'Tag' },
    { id: 'history', label: 'History', icon: 'Clock' },
    { id: 'similar', label: 'Similar', icon: 'Grid3X3' }
  ];

  const ownershipHistory = [
    {
      id: 1,
      event: 'Sale',
      from: '0x1234...5678',
      to: '0x9876...5432',
      price: '2.5 ETH',
      date: '2025-01-15',
      txHash: '0xabcd...efgh'
    },
    {
      id: 2,
      event: 'Transfer',
      from: '0x5555...6666',
      to: '0x1234...5678',
      price: '-',
      date: '2024-12-20',
      txHash: '0x1111...2222'
    },
    {
      id: 3,
      event: 'Mint',
      from: 'Null Address',
      to: '0x5555...6666',
      price: '0.08 ETH',
      date: '2024-11-10',
      txHash: '0x3333...4444'
    }
  ];

  const similarPenguins = [
    {
      id: 1001,
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop',
      price: '2.8 ETH',
      rarity: 'Rare'
    },
    {
      id: 1002,
      image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=300&fit=crop',
      price: '3.1 ETH',
      rarity: 'Epic'
    },
    {
      id: 1003,
      image: 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=300&h=300&fit=crop',
      price: '2.2 ETH',
      rarity: 'Rare'
    },
    {
      id: 1004,
      image: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?w=300&h=300&fit=crop',
      price: '4.5 ETH',
      rarity: 'Legendary'
    }
  ];

  const getRarityColor = (rarity) => {
    switch (rarity?.toLowerCase()) {
      case 'legendary': return 'text-aurora-gold';
      case 'epic': return 'text-coral-warmth';
      case 'rare': return 'text-primary';
      case 'uncommon': return 'text-penguin-belly';
      default: return 'text-muted-foreground';
    }
  };

  const getRarityBg = (rarity) => {
    switch (rarity?.toLowerCase()) {
      case 'legendary': return 'bg-aurora-gold/10 border-aurora-gold/20';
      case 'epic': return 'bg-coral-warmth/10 border-coral-warmth/20';
      case 'rare': return 'bg-primary/10 border-primary/20';
      case 'uncommon': return 'bg-penguin-belly/10 border-penguin-belly/20';
      default: return 'bg-muted/10 border-border';
    }
  };

  return (
    <div className="fixed inset-0 bg-deep-ocean/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl border border-border max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-4">
            <h2 className="text-2xl font-bold text-foreground">
              Pudgy Penguin #{penguin?.id}
            </h2>
            <div className={`px-3 py-1 rounded-full text-sm font-medium border ${getRarityBg(penguin?.rarity)} ${getRarityColor(penguin?.rarity)}`}>
              {penguin?.rarity}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Button variant="ghost" size="icon" onClick={handleFavorite}>
              <Icon 
                name="Heart" 
                size={20} 
                className={isFavorited ? 'text-coral-warmth fill-coral-warmth' : 'text-muted-foreground'}
              />
            </Button>
            <Button variant="ghost" size="icon" onClick={handleShare}>
              <Icon name="Share2" size={20} />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Image Section */}
          <div className="w-1/2 p-6 flex flex-col">
            <div className="relative aspect-square bg-gradient-to-br from-arctic-blue to-ice-sheet rounded-xl overflow-hidden mb-4">
              <Image
                src={penguin?.image}
                alt={`Pudgy Penguin #${penguin?.id}`}
                className="w-full h-full object-cover"
              />
            </div>
            
            {/* Price and Actions */}
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl">
                <div>
                  <p className="text-sm text-muted-foreground">Current Price</p>
                  <div className="flex items-center space-x-2">
                    <Icon name="Ethereum" size={20} className="text-primary" />
                    <span className="text-2xl font-bold text-foreground">
                      {penguin?.price} ETH
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-muted-foreground">USD Value</p>
                  <p className="text-lg font-semibold text-foreground">
                    ${(parseFloat(penguin?.price) * 2400)?.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <Button variant="default" className="bg-gradient-to-r from-primary to-coral-warmth">
                  Buy Now
                </Button>
                <Button variant="outline">
                  Make Offer
                </Button>
              </div>

              <div className="flex space-x-2">
                <Button variant="outline" size="sm" fullWidth>
                  View on OpenSea
                </Button>
                <Button variant="outline" size="sm" fullWidth>
                  View on LooksRare
                </Button>
              </div>
            </div>
          </div>

          {/* Content Section */}
          <div className="w-1/2 border-l border-border flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-border">
              {tabs?.map((tab) => (
                <button
                  key={tab?.id}
                  onClick={() => setActiveTab(tab?.id)}
                  className={`flex items-center space-x-2 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === tab?.id
                      ? 'text-primary border-b-2 border-primary bg-primary/5' :'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  <Icon name={tab?.icon} size={16} />
                  <span>{tab?.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {activeTab === 'details' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Overview</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-muted-foreground">Token ID</p>
                        <p className="font-medium text-foreground">#{penguin?.id}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Rarity Rank</p>
                        <p className="font-medium text-foreground">#{penguin?.rarityRank}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Rarity Score</p>
                        <p className="font-medium text-foreground">{penguin?.rarityScore}</p>
                      </div>
                      <div>
                        <p className="text-muted-foreground">Owner</p>
                        <p className="font-medium text-foreground font-mono">
                          {penguin?.owner}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-semibold text-foreground mb-3">Statistics</h3>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <Icon name="Heart" size={16} className="mx-auto mb-1 text-coral-warmth" />
                        <p className="font-medium text-foreground">{penguin?.favorites}</p>
                        <p className="text-muted-foreground">Favorites</p>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <Icon name="Eye" size={16} className="mx-auto mb-1 text-primary" />
                        <p className="font-medium text-foreground">{penguin?.views}</p>
                        <p className="text-muted-foreground">Views</p>
                      </div>
                      <div className="text-center p-3 bg-muted/50 rounded-lg">
                        <Icon name="Share2" size={16} className="mx-auto mb-1 text-penguin-belly" />
                        <p className="font-medium text-foreground">{penguin?.shares || 42}</p>
                        <p className="text-muted-foreground">Shares</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'traits' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Trait Breakdown</h3>
                  <div className="grid gap-3">
                    {penguin?.traits?.map((trait, index) => (
                      <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div>
                          <p className="font-medium text-foreground">{trait?.trait_type}</p>
                          <p className="text-sm text-muted-foreground">{trait?.value}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-medium text-foreground">{trait?.rarity}%</p>
                          <p className="text-xs text-muted-foreground">
                            {Math.floor(8888 * (trait?.rarity / 100))} have this
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'history' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Ownership History</h3>
                  <div className="space-y-3">
                    {ownershipHistory?.map((event) => (
                      <div key={event?.id} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                        <div className="flex items-center space-x-3">
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            event?.event === 'Sale' ? 'bg-penguin-belly/20 text-penguin-belly' :
                            event?.event === 'Transfer'? 'bg-primary/20 text-primary' : 'bg-aurora-gold/20 text-aurora-gold'
                          }`}>
                            <Icon 
                              name={event?.event === 'Sale' ? 'DollarSign' : 
                                   event?.event === 'Transfer' ? 'ArrowRight' : 'Sparkles'} 
                              size={16} 
                            />
                          </div>
                          <div>
                            <p className="font-medium text-foreground">{event?.event}</p>
                            <p className="text-sm text-muted-foreground">
                              From {event?.from} to {event?.to}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-medium text-foreground">{event?.price}</p>
                          <p className="text-sm text-muted-foreground">{event?.date}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'similar' && (
                <div className="space-y-4">
                  <h3 className="font-semibold text-foreground">Similar Penguins</h3>
                  <div className="grid grid-cols-2 gap-3">
                    {similarPenguins?.map((similar) => (
                      <div key={similar?.id} className="bg-muted/50 rounded-lg overflow-hidden hover:bg-muted/70 transition-colors cursor-pointer">
                        <div className="aspect-square">
                          <Image
                            src={similar?.image}
                            alt={`Pudgy Penguin #${similar?.id}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="p-3">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-foreground">#{similar?.id}</p>
                            <span className={`text-xs px-2 py-1 rounded-full ${getRarityBg(similar?.rarity)} ${getRarityColor(similar?.rarity)}`}>
                              {similar?.rarity}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-foreground mt-1">
                            {similar?.price}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PenguinDetailModal;