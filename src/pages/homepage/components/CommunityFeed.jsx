import React, { useState, useEffect } from 'react';

import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const CommunityFeed = () => {
  const [feedItems, setFeedItems] = useState([]);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    const mockFeedData = [
      {
        id: 1,
        type: 'trade',
        user: 'PenguinLover42',
        avatar: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=100&h=100&fit=crop&crop=face',
        action: 'purchased',
        item: 'Pudgy Penguin #7834',
        itemImage: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=200&h=200&fit=crop',
        price: '3.2 ETH',
        timestamp: new Date(Date.now() - 300000),
        rarity: 'Rare'
      },
      {
        id: 2,
        type: 'meme',
        user: 'WaddleKing',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
        content: `When you finally understand DeFi but still can't explain it to your mom 🐧\n\n"It's like... penguins... but with money... on the internet..."`,
        likes: 247,
        comments: 18,
        timestamp: new Date(Date.now() - 600000),
        image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=300&fit=crop'
      },
      {
        id: 3,
        type: 'discord',
        user: 'IceBreaker',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
        content: `Just hit 15K members in Discord! 🎉\n\nThe colony is growing stronger every day. Welcome all new penguins! 🐧❄️`,
        channel: '#announcements',
        timestamp: new Date(Date.now() - 900000),
        reactions: ['🎉', '🐧', '❄️', '🚀']
      },
      {
        id: 4,
        type: 'trade',
        user: 'CryptoWaddle',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
        action: 'listed',
        item: 'Pudgy Penguin #2156',
        itemImage: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=200&h=200&fit=crop',
        price: '4.8 ETH',
        timestamp: new Date(Date.now() - 1200000),
        rarity: 'Ultra Rare'
      },
      {
        id: 5,
        type: 'achievement',
        user: 'PenguinWhale',
        avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
        content: `Just completed my 50th penguin! 🐧\n\nThis collection means everything to me. The community, the art, the vibes - everything is perfect! 💙`,
        achievement: 'Collector Badge',
        timestamp: new Date(Date.now() - 1800000),
        image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop'
      }
    ];

    setFeedItems(mockFeedData);
  }, []);

  const tabs = [
    { id: 'all', label: 'All Activity', icon: 'Activity' },
    { id: 'trades', label: 'Trades', icon: 'TrendingUp' },
    { id: 'community', label: 'Community', icon: 'MessageCircle' },
    { id: 'memes', label: 'Memes', icon: 'Smile' }
  ];

  const filteredItems = feedItems?.filter(item => {
    if (activeTab === 'all') return true;
    if (activeTab === 'trades') return item?.type === 'trade';
    if (activeTab === 'community') return item?.type === 'discord' || item?.type === 'achievement';
    if (activeTab === 'memes') return item?.type === 'meme';
    return true;
  });

  const formatTimeAgo = (timestamp) => {
    const now = new Date();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${Math.floor(hours / 24)}d ago`;
  };

  const renderFeedItem = (item) => {
    switch (item?.type) {
      case 'trade':
        return (
          <div key={item?.id} className="bg-card rounded-xl p-6 ice-crystal-shadow hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-start space-x-4">
              <Image
                src={item?.avatar}
                alt={item?.user}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-semibold text-foreground">{item?.user}</span>
                  <span className="text-muted-foreground">{item?.action}</span>
                  <span className="text-sm text-muted-foreground">{formatTimeAgo(item?.timestamp)}</span>
                </div>
                
                <div className="flex items-center space-x-4 bg-muted/50 rounded-lg p-3">
                  <Image
                    src={item?.itemImage}
                    alt={item?.item}
                    className="w-16 h-16 rounded-lg object-cover"
                  />
                  <div className="flex-1">
                    <h4 className="font-medium text-foreground">{item?.item}</h4>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-lg font-bold text-primary">{item?.price}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item?.rarity === 'Ultra Rare' ? 'bg-aurora-gold/20 text-aurora-gold' :
                        item?.rarity === 'Rare'? 'bg-coral-warmth/20 text-coral-warmth' : 'bg-penguin-belly/20 text-penguin-belly'
                      }`}>
                        {item?.rarity}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'meme':
        return (
          <div key={item?.id} className="bg-card rounded-xl p-6 ice-crystal-shadow hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-start space-x-4">
              <Image
                src={item?.avatar}
                alt={item?.user}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-3">
                  <span className="font-semibold text-foreground">{item?.user}</span>
                  <span className="text-sm text-muted-foreground">{formatTimeAgo(item?.timestamp)}</span>
                </div>
                
                <p className="text-foreground mb-3 whitespace-pre-line">{item?.content}</p>
                
                {item?.image && (
                  <Image
                    src={item?.image}
                    alt="Meme"
                    className="w-full max-w-md rounded-lg object-cover mb-3"
                  />
                )}
                
                <div className="flex items-center space-x-6 text-muted-foreground">
                  <button className="flex items-center space-x-2 hover:text-coral-warmth transition-colors">
                    <Icon name="Heart" size={18} />
                    <span>{item?.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-primary transition-colors">
                    <Icon name="MessageCircle" size={18} />
                    <span>{item?.comments}</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-penguin-belly transition-colors">
                    <Icon name="Share" size={18} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );

      case 'discord':
        return (
          <div key={item?.id} className="bg-card rounded-xl p-6 ice-crystal-shadow hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-start space-x-4">
              <Image
                src={item?.avatar}
                alt={item?.user}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-semibold text-foreground">{item?.user}</span>
                  <span className="text-sm bg-primary/20 text-primary px-2 py-1 rounded">{item?.channel}</span>
                  <span className="text-sm text-muted-foreground">{formatTimeAgo(item?.timestamp)}</span>
                </div>
                
                <p className="text-foreground mb-3 whitespace-pre-line">{item?.content}</p>
                
                <div className="flex items-center space-x-2">
                  {item?.reactions?.map((reaction, index) => (
                    <span key={index} className="text-lg hover:scale-110 transition-transform cursor-pointer">
                      {reaction}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'achievement':
        return (
          <div key={item?.id} className="bg-card rounded-xl p-6 ice-crystal-shadow hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-start space-x-4">
              <Image
                src={item?.avatar}
                alt={item?.user}
                className="w-12 h-12 rounded-full object-cover"
              />
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-semibold text-foreground">{item?.user}</span>
                  <span className="text-sm bg-aurora-gold/20 text-aurora-gold px-2 py-1 rounded flex items-center space-x-1">
                    <Icon name="Award" size={14} />
                    <span>{item?.achievement}</span>
                  </span>
                  <span className="text-sm text-muted-foreground">{formatTimeAgo(item?.timestamp)}</span>
                </div>
                
                <p className="text-foreground mb-3 whitespace-pre-line">{item?.content}</p>
                
                {item?.image && (
                  <Image
                    src={item?.image}
                    alt="Achievement"
                    className="w-full max-w-md rounded-lg object-cover"
                  />
                )}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section className="py-16 px-4 bg-background">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-accent">
            Live from the Colony
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Stay updated with the latest trades, memes, and community highlights from our amazing penguin family.
          </p>
        </div>

        {/* Feed Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {tabs?.map((tab) => (
            <button
              key={tab?.id}
              onClick={() => setActiveTab(tab?.id)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 ${
                activeTab === tab?.id
                  ? 'bg-primary text-primary-foreground shadow-ice'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80 hover:text-foreground'
              }`}
            >
              <Icon name={tab?.icon} size={16} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>

        {/* Feed Items */}
        <div className="space-y-6">
          {filteredItems?.map(renderFeedItem)}
        </div>

        {/* Load More Button */}
        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="lg"
            iconName="RefreshCw"
            iconPosition="left"
            className="penguin-hover"
          >
            Load More Activity
          </Button>
        </div>
      </div>
    </section>
  );
};

export default CommunityFeed;