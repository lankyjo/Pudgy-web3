import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const FeaturedPenguins = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const featuredPenguins = [
    {
      id: 7834,
      name: 'Captain Wadsworth',
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
      rarity: 'Legendary',
      rarityScore: 98.5,
      traits: [
        { type: 'Background', value: 'Aurora Borealis', rarity: '0.1%' },
        { type: 'Body', value: 'Golden Tuxedo', rarity: '0.3%' },
        { type: 'Eyes', value: 'Diamond Sparkle', rarity: '0.2%' },
        { type: 'Accessory', value: 'Captain Hat', rarity: '0.5%' },
        { type: 'Beak', value: 'Golden', rarity: '0.4%' }
      ],
      price: '15.7 ETH',
      lastSale: '12.3 ETH',
      owner: 'PenguinCollector',
      description: 'The legendary Captain Wadsworth leads the colony with wisdom and style. This ultra-rare penguin features the coveted Aurora Borealis background and golden accessories.'
    },
    {
      id: 2156,
      name: 'Princess Flippers',
      image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=400&fit=crop',
      rarity: 'Ultra Rare',
      rarityScore: 94.2,
      traits: [
        { type: 'Background', value: 'Royal Palace', rarity: '0.8%' },
        { type: 'Body', value: 'Pink Tuxedo', rarity: '1.2%' },
        { type: 'Eyes', value: 'Sapphire Blue', rarity: '0.9%' },
        { type: 'Accessory', value: 'Tiara', rarity: '0.7%' },
        { type: 'Beak', value: 'Rose Gold', rarity: '1.1%' }
      ],
      price: '8.9 ETH',
      lastSale: '7.2 ETH',
      owner: 'RoyalWaddle',
      description: 'Princess Flippers brings elegance to the colony. Her royal heritage and stunning pink tuxedo make her one of the most sought-after penguins.'
    },
    {
      id: 9421,
      name: 'DJ Penguin',
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
      rarity: 'Rare',
      rarityScore: 87.3,
      traits: [
        { type: 'Background', value: 'Neon Club', rarity: '2.1%' },
        { type: 'Body', value: 'Disco Tuxedo', rarity: '3.4%' },
        { type: 'Eyes', value: 'Laser Focus', rarity: '2.8%' },
        { type: 'Accessory', value: 'Headphones', rarity: '1.9%' },
        { type: 'Beak', value: 'Neon Pink', rarity: '2.5%' }
      ],
      price: '4.2 ETH',
      lastSale: '3.8 ETH',
      owner: 'MusicLover42',
      description: 'DJ Penguin keeps the colony dancing with the hottest beats. His neon style and musical accessories make every gathering unforgettable.'
    },
    {
      id: 5678,
      name: 'Scholar Beaky',
      image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=400&fit=crop',
      rarity: 'Rare',
      rarityScore: 85.7,
      traits: [
        { type: 'Background', value: 'Library', rarity: '3.2%' },
        { type: 'Body', value: 'Professor Tuxedo', rarity: '2.9%' },
        { type: 'Eyes', value: 'Wise Gaze', rarity: '3.1%' },
        { type: 'Accessory', value: 'Monocle', rarity: '2.4%' },
        { type: 'Beak', value: 'Scholarly Brown', rarity: '3.8%' }
      ],
      price: '3.6 ETH',
      lastSale: '3.1 ETH',
      owner: 'WisePenguin',
      description: 'Scholar Beaky is the intellectual of the colony, always ready with fascinating facts about Antarctic life and blockchain technology.'
    }
  ];

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredPenguins?.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, featuredPenguins?.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredPenguins?.length);
    setIsAutoPlaying(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredPenguins?.length) % featuredPenguins?.length);
    setIsAutoPlaying(false);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
  };

  const getRarityColor = (rarity) => {
    switch (rarity) {
      case 'Legendary': return 'from-aurora-gold to-coral-warmth';
      case 'Ultra Rare': return 'from-primary to-penguin-belly';
      case 'Rare': return 'from-coral-warmth to-penguin-beak';
      default: return 'from-muted to-muted-foreground';
    }
  };

  const currentPenguin = featuredPenguins?.[currentSlide];

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-background to-arctic-blue/20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-accent">
            Featured Penguins
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover the most extraordinary members of our colony. Each penguin tells a unique story.
          </p>
        </div>

        <div className="relative">
          {/* Main Carousel */}
          <div className="relative overflow-hidden rounded-2xl bg-card ice-crystal-shadow">
            <div className="grid lg:grid-cols-2 gap-8 p-8">
              {/* Penguin Image */}
              <div className="relative">
                <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-arctic-blue to-ice-sheet">
                  <Image
                    src={currentPenguin?.image}
                    alt={currentPenguin?.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                  
                  {/* Rarity Badge */}
                  <div className={`absolute top-4 left-4 px-3 py-1 rounded-full text-white font-semibold text-sm bg-gradient-to-r ${getRarityColor(currentPenguin?.rarity)}`}>
                    {currentPenguin?.rarity}
                  </div>
                  
                  {/* Rarity Score */}
                  <div className="absolute top-4 right-4 bg-deep-ocean/80 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium">
                    Score: {currentPenguin?.rarityScore}
                  </div>
                </div>
              </div>

              {/* Penguin Details */}
              <div className="flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-3xl font-bold text-foreground">
                      {currentPenguin?.name}
                    </h3>
                    <span className="text-2xl font-bold text-primary">
                      #{currentPenguin?.id}
                    </span>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {currentPenguin?.description}
                  </p>

                  {/* Traits */}
                  <div className="mb-6">
                    <h4 className="text-lg font-semibold text-foreground mb-3">Traits</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentPenguin?.traits?.map((trait, index) => (
                        <div key={index} className="bg-muted/50 rounded-lg p-3">
                          <div className="text-sm text-muted-foreground">{trait?.type}</div>
                          <div className="font-medium text-foreground">{trait?.value}</div>
                          <div className="text-xs text-primary">{trait?.rarity}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Price Info */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-primary/10 rounded-lg p-4">
                      <div className="text-sm text-muted-foreground">Current Price</div>
                      <div className="text-xl font-bold text-primary">{currentPenguin?.price}</div>
                    </div>
                    <div className="bg-penguin-belly/10 rounded-lg p-4">
                      <div className="text-sm text-muted-foreground">Last Sale</div>
                      <div className="text-xl font-bold text-penguin-belly">{currentPenguin?.lastSale}</div>
                    </div>
                  </div>

                  {/* Owner */}
                  <div className="flex items-center space-x-2 mb-6">
                    <Icon name="User" size={16} className="text-muted-foreground" />
                    <span className="text-sm text-muted-foreground">Owned by</span>
                    <span className="font-medium text-foreground">{currentPenguin?.owner}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <Link to="/nft-collection-gallery" className="flex-1">
                    <Button
                      variant="default"
                      fullWidth
                      iconName="Eye"
                      iconPosition="left"
                      className="bg-gradient-to-r from-primary to-coral-warmth hover:from-primary/90 hover:to-coral-warmth/90"
                    >
                      View Details
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    iconName="Heart"
                    iconPosition="left"
                    className="penguin-hover"
                  >
                    Add to Wishlist
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Arrows */}
          <button
            onClick={prevSlide}
            className="absolute left-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card transition-colors duration-300 ice-crystal-shadow"
          >
            <Icon name="ChevronLeft" size={24} className="text-foreground" />
          </button>
          
          <button
            onClick={nextSlide}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 w-12 h-12 bg-card/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-card transition-colors duration-300 ice-crystal-shadow"
          >
            <Icon name="ChevronRight" size={24} className="text-foreground" />
          </button>
        </div>

        {/* Slide Indicators */}
        <div className="flex justify-center space-x-2 mt-8">
          {featuredPenguins?.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? 'bg-primary scale-125' :'bg-muted hover:bg-muted-foreground'
              }`}
            />
          ))}
        </div>

        {/* Auto-play Toggle */}
        <div className="flex justify-center mt-6">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-lg font-medium transition-colors duration-300 ${
              isAutoPlaying
                ? 'bg-primary/20 text-primary' :'bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            <Icon name={isAutoPlaying ? "Pause" : "Play"} size={16} />
            <span>{isAutoPlaying ? 'Pause' : 'Play'} Auto-scroll</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedPenguins;