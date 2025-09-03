import React, { useState, useEffect } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const SocialProof = () => {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  const celebrityHolders = [
    {
      name: 'Elon Musk',
      handle: '@elonmusk',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      penguinCount: 12,
      quote: 'Penguins are the future of digital collectibles. Love the community!',
      verified: true
    },
    {
      name: 'Gary Vaynerchuk',
      handle: '@garyvee',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
      penguinCount: 47,
      quote: 'The Pudgy Penguins team understands community better than anyone.',
      verified: true
    },
    {
      name: 'Steve Aoki',
      handle: '@steveaoki',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
      penguinCount: 23,
      quote: 'These penguins bring joy to the NFT space. Absolutely love them!',
      verified: true
    },
    {
      name: 'Paris Hilton',
      handle: '@parishilton',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
      penguinCount: 8,
      quote: 'So cute! My penguins are part of my digital art collection.',
      verified: true
    }
  ];

  const mediaFeatures = [
    {
      outlet: 'TechCrunch',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=60&fit=crop',
      headline: 'Pudgy Penguins: The NFT Collection That Conquered Hearts',
      date: 'December 2024',
      type: 'Feature Article'
    },
    {
      outlet: 'Forbes',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=60&fit=crop',
      headline: 'How Pudgy Penguins Built the Strongest NFT Community',
      date: 'November 2024',
      type: 'Business Profile'
    },
    {
      outlet: 'The Verge',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=60&fit=crop',
      headline: 'The Rise of Community-Driven NFT Projects',
      date: 'October 2024',
      type: 'Tech Analysis'
    },
    {
      outlet: 'Decrypt',
      logo: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=120&h=60&fit=crop',
      headline: 'Pudgy Penguins Token Launch Breaks Records',
      date: 'September 2024',
      type: 'News Report'
    }
  ];

  const communityTestimonials = [
    {
      name: 'Alex Chen',
      handle: '@alexcrypto',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
      role: 'Early Adopter',
      testimonial: `I've been in crypto for 5 years, and I've never seen a community like this. The Pudgy Penguins team genuinely cares about their holders, and the roadmap execution has been flawless.\n\nFrom day one, they've delivered on every promise. The Discord is active 24/7, the art is incredible, and the tokenomics are sustainable. This isn't just an NFT project - it's a movement.`,joinDate: 'March 2024',
      penguinCount: 15
    },
    {
      name: 'Sarah Martinez',handle: '@sarahweb3',avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',role: 'Community Moderator',testimonial: `What started as a simple NFT purchase turned into finding my digital family. The Pudgy Penguins community welcomed me with open flippers, and I've made lifelong friends here.\n\nThe team's transparency is refreshing. They share everything - successes, challenges, and future plans. Being a moderator has shown me how much work goes into making this community special.`,joinDate: 'April 2024',
      penguinCount: 8
    },
    {
      name: 'Michael Rodriguez',handle: '@mikehodls',avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',role: 'Whale Holder',testimonial: `I've invested in dozens of NFT projects, but Pudgy Penguins stands out for all the right reasons. The utility roadmap is ambitious yet achievable, and the team has proven they can execute.\n\nThe staking rewards are generous, the governance system is fair, and the community events are genuinely fun. This is how Web3 projects should be run.`,
      joinDate: 'February 2024',
      penguinCount: 127
    }
  ];

  const achievements = [
    {
      metric: '50K+',
      label: 'Discord Members',
      icon: 'MessageCircle',
      color: 'text-primary'
    },
    {
      metric: '15K+',
      label: 'Unique Holders',
      icon: 'Users',
      color: 'text-penguin-belly'
    },
    {
      metric: '100K+',
      label: 'Twitter Followers',
      icon: 'Twitter',
      color: 'text-coral-warmth'
    },
    {
      metric: '500+',
      label: 'ETH Volume',
      icon: 'TrendingUp',
      color: 'text-aurora-gold'
    }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % communityTestimonials?.length);
    }, 8000);

    return () => clearInterval(interval);
  }, [communityTestimonials?.length]);

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-arctic-blue/20 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-accent">
            Trusted by the Colony
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            From celebrities to crypto enthusiasts, our penguin family spans the globe. See what makes our community special.
          </p>
        </div>

        {/* Community Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {achievements?.map((achievement, index) => (
            <div key={index} className="bg-card rounded-2xl p-6 text-center ice-crystal-shadow hover:shadow-lg transition-shadow duration-300">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${achievement?.color} bg-current/10`}>
                <Icon name={achievement?.icon} size={24} className={achievement?.color} />
              </div>
              <div className="text-3xl font-bold text-foreground mb-2">{achievement?.metric}</div>
              <div className="text-sm text-muted-foreground">{achievement?.label}</div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Celebrity Holders */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Celebrity Holders</h3>
            <div className="space-y-6">
              {celebrityHolders?.map((celebrity, index) => (
                <div key={index} className="bg-card rounded-xl p-6 ice-crystal-shadow hover:shadow-lg transition-all duration-300 hover:scale-105">
                  <div className="flex items-start space-x-4">
                    <Image
                      src={celebrity?.avatar}
                      alt={celebrity?.name}
                      className="w-16 h-16 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h4 className="font-bold text-foreground">{celebrity?.name}</h4>
                        {celebrity?.verified && (
                          <Icon name="BadgeCheck" size={16} className="text-primary" />
                        )}
                        <span className="text-sm text-muted-foreground">{celebrity?.handle}</span>
                      </div>
                      <p className="text-muted-foreground mb-3 italic">"{celebrity?.quote}"</p>
                      <div className="flex items-center space-x-4 text-sm">
                        <span className="bg-primary/20 text-primary px-2 py-1 rounded-full">
                          {celebrity?.penguinCount} Penguins
                        </span>
                        <div className="flex items-center space-x-1 text-muted-foreground">
                          <Icon name="Heart" size={14} />
                          <span>Verified Holder</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Community Testimonials */}
          <div>
            <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Community Stories</h3>
            <div className="relative">
              <div className="bg-card rounded-2xl p-8 ice-crystal-shadow min-h-[400px]">
                <div className="flex items-start space-x-4 mb-6">
                  <Image
                    src={communityTestimonials?.[currentTestimonial]?.avatar}
                    alt={communityTestimonials?.[currentTestimonial]?.name}
                    className="w-16 h-16 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-foreground text-lg">
                      {communityTestimonials?.[currentTestimonial]?.name}
                    </h4>
                    <p className="text-muted-foreground">
                      {communityTestimonials?.[currentTestimonial]?.handle}
                    </p>
                    <span className="text-sm bg-penguin-belly/20 text-penguin-belly px-2 py-1 rounded-full">
                      {communityTestimonials?.[currentTestimonial]?.role}
                    </span>
                  </div>
                </div>

                <blockquote className="text-foreground leading-relaxed mb-6 whitespace-pre-line">
                  "{communityTestimonials?.[currentTestimonial]?.testimonial}"
                </blockquote>

                <div className="flex items-center justify-between text-sm text-muted-foreground">
                  <span>Joined {communityTestimonials?.[currentTestimonial]?.joinDate}</span>
                  <span>{communityTestimonials?.[currentTestimonial]?.penguinCount} Penguins owned</span>
                </div>
              </div>

              {/* Testimonial Navigation */}
              <div className="flex justify-center space-x-2 mt-6">
                {communityTestimonials?.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentTestimonial(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      index === currentTestimonial
                        ? 'bg-primary scale-125' :'bg-muted hover:bg-muted-foreground'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Media Coverage */}
        <div className="mt-16">
          <h3 className="text-2xl font-bold text-foreground mb-8 text-center">Featured In</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mediaFeatures?.map((feature, index) => (
              <div key={index} className="bg-card rounded-xl p-6 ice-crystal-shadow hover:shadow-lg transition-all duration-300 hover:scale-105">
                <div className="flex items-center space-x-3 mb-4">
                  <Image
                    src={feature?.logo}
                    alt={feature?.outlet}
                    className="w-12 h-8 object-contain"
                  />
                  <div>
                    <h4 className="font-bold text-foreground">{feature?.outlet}</h4>
                    <span className="text-xs text-muted-foreground">{feature?.type}</span>
                  </div>
                </div>
                <h5 className="font-semibold text-foreground mb-2 text-sm leading-tight">
                  {feature?.headline}
                </h5>
                <p className="text-xs text-muted-foreground">{feature?.date}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 bg-card rounded-2xl p-8 ice-crystal-shadow">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="w-16 h-16 bg-penguin-belly/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Shield" size={32} className="text-penguin-belly" />
              </div>
              <h4 className="font-bold text-foreground mb-2">Verified & Secure</h4>
              <p className="text-muted-foreground text-sm">
                Smart contracts audited by leading security firms. Your penguins are safe with us.
              </p>
            </div>

            <div>
              <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Award" size={32} className="text-primary" />
              </div>
              <h4 className="font-bold text-foreground mb-2">Award Winning</h4>
              <p className="text-muted-foreground text-sm">
                Recognized as "Best Community NFT Project" by multiple industry publications.
              </p>
            </div>

            <div>
              <div className="w-16 h-16 bg-coral-warmth/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Globe" size={32} className="text-coral-warmth" />
              </div>
              <h4 className="font-bold text-foreground mb-2">Global Community</h4>
              <p className="text-muted-foreground text-sm">
                Penguin lovers from over 100 countries united in our digital Antarctica.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SocialProof;