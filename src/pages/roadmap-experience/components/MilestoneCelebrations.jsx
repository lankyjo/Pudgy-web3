import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const MilestoneCelebrations = () => {
  const [selectedCelebration, setSelectedCelebration] = useState(null);

  const celebrations = [
    {
      id: 1,
      milestone: "10K NFT Collection Launch",
      date: "March 15, 2024",
      image: "https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=300&fit=crop",
      description: "The initial launch of 10,000 unique Pudgy Penguin NFTs marked the beginning of our Antarctic adventure.",
      stats: {
        tradingVolume: "2,847 ETH",
        mediaReach: "50M+ impressions",
        communityGrowth: "+15,000 members"
      },
      highlights: [
        "Sold out in under 6 hours",
        "Featured on major crypto news outlets",
        "Celebrity endorsements from 5+ influencers",
        "Community celebration events worldwide"
      ],
      mediaLinks: [
        { type: "twitter", url: "#", label: "Twitter Announcement" },
        { type: "youtube", url: "#", label: "Launch Video" },
        { type: "news", url: "#", label: "Press Coverage" }
      ]
    },
    {
      id: 2,
      milestone: "OpenSea Partnership",
      date: "June 8, 2024",
      image: "https://images.unsplash.com/photo-1639762681485-074b7f938ba0?w=400&h=300&fit=crop",
      description: "Official partnership with OpenSea brought enhanced visibility and trading features to our community.",
      stats: {
        tradingVolume: "5,234 ETH",
        mediaReach: "75M+ impressions",
        communityGrowth: "+25,000 members"
      },
      highlights: [
        "Featured collection status on OpenSea",
        "Exclusive trading rewards program",
        "Enhanced metadata and rarity tools",
        "Cross-platform promotion campaigns"
      ],
      mediaLinks: [
        { type: "twitter", url: "#", label: "Partnership Tweet" },
        { type: "blog", url: "#", label: "Official Blog Post" },
        { type: "news", url: "#", label: "Industry Coverage" }
      ]
    },
    {
      id: 3,
      milestone: "Mobile App Beta Launch",
      date: "September 22, 2024",
      image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&h=300&fit=crop",
      description: "Beta release of our mobile app introduced AR features and mobile-first penguin interactions.",
      stats: {
        tradingVolume: "1,892 ETH",
        mediaReach: "30M+ impressions",
        communityGrowth: "+12,000 members"
      },
      highlights: [
        "10,000+ beta testers in first week",
        "AR penguin placement feature",
        "Mobile-exclusive mini-games",
        "Push notifications for community events"
      ],
      mediaLinks: [
        { type: "app", url: "#", label: "Download Beta" },
        { type: "youtube", url: "#", label: "Demo Video" },
        { type: "twitter", url: "#", label: "Beta Announcement" }
      ]
    }
  ];

  const getMediaIcon = (type) => {
    switch (type) {
      case 'twitter': return 'Twitter';
      case 'youtube': return 'Youtube';
      case 'blog': return 'FileText';
      case 'news': return 'Newspaper';
      case 'app': return 'Smartphone';
      default: return 'ExternalLink';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground flex items-center mb-2">
          <Icon name="PartyPopper" size={20} className="mr-2 text-coral-warmth" />
          Milestone Celebrations
        </h3>
        <p className="text-sm text-muted-foreground">
          Relive the excitement of our major achievements and community celebrations
        </p>
      </div>
      <div className="space-y-6">
        {celebrations?.map((celebration) => (
          <div
            key={celebration?.id}
            className={`border border-border rounded-lg overflow-hidden transition-all duration-300 ${
              selectedCelebration === celebration?.id 
                ? 'ring-2 ring-primary shadow-lg' 
                : 'hover:shadow-md'
            }`}
          >
            {/* Header */}
            <div className="relative">
              <Image
                src={celebration?.image}
                alt={celebration?.milestone}
                className="w-full h-48 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <h4 className="text-lg font-semibold text-white mb-1">
                  {celebration?.milestone}
                </h4>
                <p className="text-sm text-white/80">{celebration?.date}</p>
              </div>
              <button
                onClick={() => setSelectedCelebration(
                  selectedCelebration === celebration?.id ? null : celebration?.id
                )}
                className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/30 transition-colors"
              >
                <Icon 
                  name={selectedCelebration === celebration?.id ? "ChevronUp" : "ChevronDown"} 
                  size={16} 
                />
              </button>
            </div>

            {/* Content */}
            <div className="p-4">
              <p className="text-muted-foreground mb-4 leading-relaxed">
                {celebration?.description}
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-lg font-bold text-primary">
                    {celebration?.stats?.tradingVolume}
                  </div>
                  <div className="text-xs text-muted-foreground">Trading Volume</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-penguin-belly">
                    {celebration?.stats?.mediaReach}
                  </div>
                  <div className="text-xs text-muted-foreground">Media Reach</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-bold text-aurora-gold">
                    {celebration?.stats?.communityGrowth}
                  </div>
                  <div className="text-xs text-muted-foreground">Community Growth</div>
                </div>
              </div>

              {/* Expanded Content */}
              {selectedCelebration === celebration?.id && (
                <div className="space-y-4 border-t border-border pt-4">
                  {/* Highlights */}
                  <div>
                    <h5 className="font-semibold text-foreground mb-2 flex items-center">
                      <Icon name="Star" size={16} className="mr-2 text-aurora-gold" />
                      Key Highlights
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {celebration?.highlights?.map((highlight, index) => (
                        <div key={index} className="flex items-start space-x-2">
                          <Icon name="CheckCircle" size={14} className="text-penguin-belly mt-0.5 shrink-0" />
                          <span className="text-sm text-muted-foreground">{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Media Links */}
                  <div>
                    <h5 className="font-semibold text-foreground mb-2 flex items-center">
                      <Icon name="Link" size={16} className="mr-2 text-primary" />
                      Media Coverage
                    </h5>
                    <div className="flex flex-wrap gap-2">
                      {celebration?.mediaLinks?.map((link, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          iconName={getMediaIcon(link?.type)}
                          iconPosition="left"
                        >
                          {link?.label}
                        </Button>
                      ))}
                    </div>
                  </div>

                  {/* Share Button */}
                  <div className="flex justify-end pt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      iconName="Share2"
                      iconPosition="left"
                    >
                      Share Celebration
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
      {/* Archive Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="text-center">
          <h4 className="font-semibold text-foreground mb-2">Celebration Archive</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <div className="text-xl font-bold text-primary">15</div>
              <div className="text-xs text-muted-foreground">Major Milestones</div>
            </div>
            <div>
              <div className="text-xl font-bold text-penguin-belly">150M+</div>
              <div className="text-xs text-muted-foreground">Total Reach</div>
            </div>
            <div>
              <div className="text-xl font-bold text-aurora-gold">50K+</div>
              <div className="text-xs text-muted-foreground">Community Growth</div>
            </div>
            <div>
              <div className="text-xl font-bold text-coral-warmth">8.5K ETH</div>
              <div className="text-xs text-muted-foreground">Total Volume</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MilestoneCelebrations;