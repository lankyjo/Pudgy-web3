import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const NFTCard = ({ penguin, onFavorite, onShare, onViewDetails }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorited, setIsFavorited] = useState(penguin?.isFavorited || false);

  const handleFavorite = (e) => {
    e?.stopPropagation();
    setIsFavorited(!isFavorited);
    onFavorite(penguin?.id, !isFavorited);
  };

  const handleShare = (e) => {
    e?.stopPropagation();
    onShare(penguin);
  };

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
    <div
      className="group relative bg-card rounded-xl border border-border overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 hover:-translate-y-1 cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails(penguin)}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-arctic-blue to-ice-sheet">
        <Image
          src={penguin?.image}
          alt={`Pudgy Penguin #${penguin?.id}`}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        
        {/* Rarity Badge */}
        <div className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium border ${getRarityBg(penguin?.rarity)} ${getRarityColor(penguin?.rarity)}`}>
          {penguin?.rarity}
        </div>

        {/* Action Buttons */}
        <div className={`absolute top-3 right-3 flex space-x-2 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 bg-background/80 backdrop-blur-sm hover:bg-background"
            onClick={handleFavorite}
          >
            <Icon 
              name={isFavorited ? "Heart" : "Heart"} 
              size={16} 
              className={isFavorited ? 'text-coral-warmth fill-coral-warmth' : 'text-muted-foreground'}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="w-8 h-8 bg-background/80 backdrop-blur-sm hover:bg-background"
            onClick={handleShare}
          >
            <Icon name="Share2" size={16} className="text-muted-foreground" />
          </Button>
        </div>

        {/* Hover Overlay */}
        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean/80 via-transparent to-transparent flex items-end p-4">
            <div className="w-full">
              <div className="flex flex-wrap gap-1 mb-2">
                {penguin?.traits?.slice(0, 3)?.map((trait, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-background/90 text-xs rounded-full text-foreground font-medium"
                  >
                    {trait?.trait_type}: {trait?.value}
                  </span>
                ))}
                {penguin?.traits?.length > 3 && (
                  <span className="px-2 py-1 bg-background/90 text-xs rounded-full text-muted-foreground">
                    +{penguin?.traits?.length - 3} more
                  </span>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Card Content */}
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-semibold text-foreground">
            Pudgy Penguin #{penguin?.id}
          </h3>
          <div className="flex items-center space-x-1">
            <Icon name="Star" size={14} className="text-aurora-gold fill-aurora-gold" />
            <span className="text-sm font-medium text-foreground">
              {penguin?.rarityScore}
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center space-x-2">
            <Icon name="Ethereum" size={16} className="text-primary" />
            <span className="font-bold text-lg text-foreground">
              {penguin?.price} ETH
            </span>
          </div>
          {penguin?.lastSale && (
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Last Sale</p>
              <p className="text-sm font-medium text-foreground">
                {penguin?.lastSale} ETH
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center space-x-1">
            <Icon name="Heart" size={14} />
            <span>{penguin?.favorites}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Eye" size={14} />
            <span>{penguin?.views}</span>
          </div>
          <div className="flex items-center space-x-1">
            <Icon name="Clock" size={14} />
            <span>{penguin?.timeAgo}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NFTCard;