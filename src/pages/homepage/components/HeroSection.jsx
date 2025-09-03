import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const HeroSection = () => {
  const [communityMetrics, setCommunityMetrics] = useState({
    floorPrice: 2.45,
    totalHolders: 12847,
    activeMembers: 3421
  });

  const [animatedPenguins, setAnimatedPenguins] = useState([]);

  useEffect(() => {
    // Generate animated penguins for the colony scene
    const penguins = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: 60 + Math.random() * 20,
      size: 20 + Math.random() * 15,
      delay: Math.random() * 2,
      trait: ['Crown', 'Sunglasses', 'Scarf', 'Hat', 'Bow Tie', 'Headphones', 'Monocle', 'Bandana']?.[i]
    }));
    setAnimatedPenguins(penguins);

    // Simulate live metrics updates
    const interval = setInterval(() => {
      setCommunityMetrics(prev => ({
        floorPrice: prev?.floorPrice + (Math.random() - 0.5) * 0.1,
        totalHolders: prev?.totalHolders + Math.floor(Math.random() * 3),
        activeMembers: prev?.activeMembers + Math.floor(Math.random() * 10 - 5)
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-arctic-blue via-ice-sheet to-background overflow-hidden">
      {/* Animated Arctic Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/10 to-coral-warmth/10 aurora-glow opacity-30"></div>
        
        {/* Floating Ice Crystals */}
        <div className="absolute inset-0">
          {Array.from({ length: 20 })?.map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 bg-white/20 rounded-full animate-pulse"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>
      {/* Animated Penguin Colony */}
      <div className="absolute bottom-0 left-0 w-full h-64 overflow-hidden">
        {animatedPenguins?.map((penguin) => (
          <div
            key={penguin?.id}
            className="absolute penguin-waddle"
            style={{
              left: `${penguin?.x}%`,
              bottom: `${penguin?.y}px`,
              animationDelay: `${penguin?.delay}s`
            }}
          >
            <div 
              className="relative bg-gradient-to-b from-deep-ocean to-penguin-gray rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer"
              style={{ width: `${penguin?.size}px`, height: `${penguin?.size}px` }}
            >
              <div className="w-2 h-2 bg-white rounded-full absolute top-1/4 left-1/3"></div>
              <div className="w-2 h-2 bg-white rounded-full absolute top-1/4 right-1/3"></div>
              <div className="w-1 h-1 bg-penguin-beak rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2"></div>
              
              {/* Trait indicator */}
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-aurora-gold rounded-full text-xs flex items-center justify-center">
                <Icon name="Star" size={8} className="text-white" />
              </div>
            </div>
            
            {/* Trait tooltip */}
            <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-deep-ocean text-white text-xs px-2 py-1 rounded opacity-0 hover:opacity-100 transition-opacity duration-300 whitespace-nowrap">
              {penguin?.trait}
            </div>
          </div>
        ))}
      </div>
      {/* Main Hero Content */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 font-accent">
            Welcome to the{' '}
            <span className="bg-gradient-to-r from-primary to-coral-warmth bg-clip-text text-transparent">
              Waddle
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Join the most adorable revolution in crypto. Where community meets cuteness, and penguins rule the blockchain.
          </p>

          {/* Live Community Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12 max-w-3xl mx-auto">
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 ice-crystal-shadow">
              <div className="flex items-center justify-center mb-2">
                <Icon name="TrendingUp" size={24} className="text-penguin-beak mr-2" />
                <span className="text-sm font-medium text-muted-foreground">Floor Price</span>
              </div>
              <div className="text-2xl font-bold text-foreground">
                {communityMetrics?.floorPrice?.toFixed(2)} ETH
              </div>
            </div>
            
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 ice-crystal-shadow">
              <div className="flex items-center justify-center mb-2">
                <Icon name="Users" size={24} className="text-primary mr-2" />
                <span className="text-sm font-medium text-muted-foreground">Total Holders</span>
              </div>
              <div className="text-2xl font-bold text-foreground">
                {communityMetrics?.totalHolders?.toLocaleString()}
              </div>
            </div>
            
            <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-6 ice-crystal-shadow">
              <div className="flex items-center justify-center mb-2">
                <Icon name="MessageCircle" size={24} className="text-penguin-belly mr-2" />
                <span className="text-sm font-medium text-muted-foreground">Active Members</span>
              </div>
              <div className="text-2xl font-bold text-foreground">
                {communityMetrics?.activeMembers?.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              variant="default"
              size="lg"
              className="bg-gradient-to-r from-primary to-coral-warmth hover:from-primary/90 hover:to-coral-warmth/90 text-white font-semibold px-8 py-4 text-lg penguin-waddle"
              iconName="Wallet"
              iconPosition="left"
            >
              Join the Colony
            </Button>
            
            <Link to="/nft-collection-gallery">
              <Button
                variant="outline"
                size="lg"
                className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-semibold px-8 py-4 text-lg penguin-hover"
                iconName="Image"
                iconPosition="left"
              >
                Explore Penguins
              </Button>
            </Link>
          </div>

          {/* Social Proof Indicators */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 opacity-70">
            <div className="flex items-center space-x-2">
              <Icon name="Shield" size={20} className="text-penguin-belly" />
              <span className="text-sm text-muted-foreground">Verified Collection</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Award" size={20} className="text-aurora-gold" />
              <span className="text-sm text-muted-foreground">Top 10 NFT Project</span>
            </div>
            <div className="flex items-center space-x-2">
              <Icon name="Globe" size={20} className="text-primary" />
              <span className="text-sm text-muted-foreground">Global Community</span>
            </div>
          </div>
        </div>
      </div>
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <Icon name="ChevronDown" size={32} className="text-muted-foreground" />
      </div>
    </section>
  );
};

export default HeroSection;