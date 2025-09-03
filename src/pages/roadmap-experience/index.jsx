import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import MilestoneCard from './components/MilestoneCard';
import TimelineNavigation from './components/TimelineNavigation';
import CommunityVoting from './components/CommunityVoting';
import ProgressTracker from './components/ProgressTracker';
import MilestoneCelebrations from './components/MilestoneCelebrations';
import DevelopmentUpdates from './components/DevelopmentUpdates';

const RoadmapExperience = () => {
  const [activePhase, setActivePhase] = useState('ecosystem');
  const [activeMilestone, setActiveMilestone] = useState(null);
  const [viewMode, setViewMode] = useState('timeline'); // timeline, voting, celebrations, updates

  // Mock data for phases
  const phases = [
    {
      id: 'genesis',
      name: 'Genesis Colony',
      period: 'Q1 2024',
      status: 'completed',
      milestoneCount: 5
    },
    {
      id: 'expansion',
      name: 'Territory Expansion',
      period: 'Q2 2024',
      status: 'completed',
      milestoneCount: 8
    },
    {
      id: 'ecosystem',
      name: 'Ecosystem Development',
      period: 'Q3-Q4 2024',
      status: 'in-progress',
      milestoneCount: 12
    },
    {
      id: 'metaverse',
      name: 'Metaverse Integration',
      period: 'Q1-Q2 2025',
      status: 'upcoming',
      milestoneCount: 10
    },
    {
      id: 'future',
      name: 'Future Horizons',
      period: 'Q3+ 2025',
      status: 'upcoming',
      milestoneCount: 15
    }
  ];

  // Mock data for milestones
  const milestones = {
    genesis: [
      {
        id: 'g1',
        title: 'Initial NFT Collection Launch',
        quarter: 'Q1 2024',
        status: 'completed',
        progress: 100,
        description: 'Launch of 10,000 unique Pudgy Penguin NFTs with distinctive traits and rarity levels, establishing the foundation of our Antarctic colony.',
        features: [
          '10,000 unique penguin NFTs',
          'Trait-based rarity system',
          'Community-driven artwork',
          'Smart contract deployment'
        ],
        communityImpact: 'Established the core community of penguin holders and created the foundation for all future ecosystem developments.',
        resources: ['Art Team', 'Smart Contract Development', 'Community Management'],
        timeline: 'Completed March 2024'
      },
      {
        id: 'g2',
        title: 'Community Discord Launch',
        quarter: 'Q1 2024',
        status: 'completed',
        progress: 100,
        description: 'Official Discord server launch with dedicated channels for holders, creating the central hub for community interaction.',
        features: [
          'Holder-exclusive channels',
          'Community events',
          'Real-time announcements',
          'Moderation system'
        ],
        communityImpact: 'Created a thriving community space with over 50,000 active members participating in daily discussions.',
        resources: ['Community Team', 'Discord Bots', 'Moderation Tools'],
        timeline: 'Completed March 2024'
      }
    ],
    expansion: [
      {
        id: 'e1',
        title: 'OpenSea Marketplace Integration',
        quarter: 'Q2 2024',
        status: 'completed',
        progress: 100,
        description: 'Full integration with OpenSea marketplace featuring enhanced metadata, rarity tools, and promotional campaigns.',
        features: [
          'Enhanced metadata display',
          'Rarity ranking system',
          'Featured collection status',
          'Trading analytics'
        ],
        communityImpact: 'Increased trading volume by 300% and attracted new collectors to the ecosystem.',
        resources: ['Partnership Team', 'Technical Integration', 'Marketing'],
        timeline: 'Completed June 2024'
      },
      {
        id: 'e2',
        title: 'Celebrity Endorsements Campaign',
        quarter: 'Q2 2024',
        status: 'completed',
        progress: 100,
        description: 'Strategic partnerships with celebrities and influencers to increase mainstream awareness and adoption.',
        features: [
          'Celebrity holder program',
          'Social media campaigns',
          'Mainstream media coverage',
          'Brand collaborations'
        ],
        communityImpact: 'Brought mainstream attention with over 100M social media impressions and celebrity endorsements.',
        resources: ['PR Team', 'Influencer Relations', 'Content Creation'],
        timeline: 'Completed August 2024'
      }
    ],
    ecosystem: [
      {
        id: 'ec1',
        title: 'Mobile App Development',
        quarter: 'Q4 2024',
        status: 'in-progress',
        progress: 85,
        description: 'Native mobile application with AR features, wallet integration, and exclusive mobile-only experiences.',
        features: [
          'AR penguin placement',
          'Mobile wallet integration',
          'Push notifications',
          'Offline NFT viewing'
        ],
        communityImpact: 'Will provide mobile-first experience for community members and attract new mobile-native users.',
        resources: ['Mobile Development', 'AR Technology', 'UX Design'],
        timeline: 'Expected completion January 2025'
      },
      {
        id: 'ec2',
        title: 'Staking & Rewards System',
        quarter: 'Q4 2024',
        status: 'in-progress',
        progress: 60,
        description: 'NFT staking mechanism with token rewards, governance voting rights, and exclusive holder benefits.',
        features: [
          'NFT staking pools',
          'Token reward distribution',
          'Governance voting',
          'Exclusive holder perks'
        ],
        communityImpact: 'Provides utility and passive income opportunities for long-term holders while strengthening community governance.',
        resources: ['Smart Contract Development', 'Tokenomics Design', 'Security Audit'],
        timeline: 'Expected completion February 2025'
      },
      {
        id: 'ec3',
        title: 'Merchandise Store Launch',
        quarter: 'Q4 2024',
        status: 'upcoming',
        progress: 30,
        description: 'Physical merchandise store featuring penguin-themed apparel, collectibles, and exclusive holder items.',
        features: [
          'Apparel collection',
          'Physical collectibles',
          'Holder-exclusive items',
          'Crypto payment integration'
        ],
        communityImpact: 'Extends brand presence into physical world and provides additional revenue streams for ecosystem development.',
        resources: ['E-commerce Platform', 'Supply Chain', 'Design Team'],
        timeline: 'Expected launch March 2025'
      }
    ],
    metaverse: [
      {
        id: 'm1',
        title: 'Virtual World Integration',
        quarter: 'Q1 2025',
        status: 'upcoming',
        progress: 15,
        description: 'Integration with major metaverse platforms allowing penguin avatars and virtual land ownership.',
        features: [
          'Avatar integration',
          'Virtual land parcels',
          'Metaverse events',
          'Cross-platform compatibility'
        ],
        communityImpact: 'Expands utility into virtual worlds and creates new social experiences for community members.',
        resources: ['Metaverse Development', '3D Modeling', 'Platform Partnerships'],
        timeline: 'Planning phase - Q1 2025'
      }
    ],
    future: [
      {
        id: 'f1',
        title: 'Community-Driven Features',
        quarter: 'Q3 2025',
        status: 'upcoming',
        progress: 0,
        description: 'Features and developments determined entirely by community voting and proposals.',
        features: [
          'Community proposals',
          'Democratic voting',
          'Decentralized development',
          'Open-source contributions'
        ],
        communityImpact: 'Fully democratizes the development process and ensures community needs drive future innovations.',
        resources: ['Community Governance', 'Development Resources', 'Voting Infrastructure'],
        timeline: 'Ongoing from Q3 2025'
      }
    ]
  };

  const currentMilestones = milestones?.[activePhase] || [];
  const overallProgress = 68; // Mock overall progress

  const handlePhaseChange = (phaseId) => {
    setActivePhase(phaseId);
    setActiveMilestone(null);
  };

  const handleMilestoneExpand = (milestoneId) => {
    setActiveMilestone(milestoneId);
  };

  useEffect(() => {
    // Scroll to top when phase changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activePhase]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      {/* Hero Section */}
      <section className="pt-20 pb-12 bg-gradient-to-br from-arctic-blue via-background to-ice-sheet">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-6">
              <Icon name="Map" size={32} className="text-primary" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Antarctic Expedition
              <span className="block text-primary">Roadmap</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Follow our journey from the initial colony establishment to building the ultimate penguin ecosystem. 
              Each milestone represents a step forward in our Antarctic adventure.
            </p>
          </div>

          {/* View Mode Selector */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {[
              { id: 'timeline', label: 'Timeline View', icon: 'Clock' },
              { id: 'voting', label: 'Community Voting', icon: 'Vote' },
              { id: 'celebrations', label: 'Celebrations', icon: 'PartyPopper' },
              { id: 'updates', label: 'Dev Updates', icon: 'GitBranch' }
            ]?.map((mode) => (
              <Button
                key={mode?.id}
                variant={viewMode === mode?.id ? 'default' : 'outline'}
                size="sm"
                iconName={mode?.icon}
                iconPosition="left"
                onClick={() => setViewMode(mode?.id)}
                className="transition-all duration-300"
              >
                {mode?.label}
              </Button>
            ))}
          </div>
        </div>
      </section>
      {/* Main Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {viewMode === 'timeline' && (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
              {/* Sidebar Navigation */}
              <div className="lg:col-span-1 space-y-6">
                <TimelineNavigation
                  phases={phases}
                  activePhase={activePhase}
                  onPhaseChange={handlePhaseChange}
                />
                <ProgressTracker
                  currentPhase={activePhase}
                  overallProgress={overallProgress}
                />
              </div>

              {/* Main Timeline */}
              <div className="lg:col-span-3">
                <div className="mb-8">
                  <h2 className="text-2xl font-bold text-foreground mb-2">
                    {phases?.find(p => p?.id === activePhase)?.name}
                  </h2>
                  <p className="text-muted-foreground">
                    {phases?.find(p => p?.id === activePhase)?.period} • {currentMilestones?.length} milestones
                  </p>
                </div>

                <div className="space-y-6">
                  {currentMilestones?.map((milestone) => (
                    <MilestoneCard
                      key={milestone?.id}
                      milestone={milestone}
                      isActive={activeMilestone === milestone?.id}
                      onExpand={handleMilestoneExpand}
                    />
                  ))}
                </div>

                {currentMilestones?.length === 0 && (
                  <div className="text-center py-12">
                    <Icon name="MapPin" size={48} className="text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      Uncharted Territory
                    </h3>
                    <p className="text-muted-foreground">
                      This phase is still being planned. Check back soon for updates!
                    </p>
                  </div>
                )}
              </div>
            </div>
          )}

          {viewMode === 'voting' && (
            <div className="max-w-4xl mx-auto">
              <CommunityVoting />
            </div>
          )}

          {viewMode === 'celebrations' && (
            <div className="max-w-4xl mx-auto">
              <MilestoneCelebrations />
            </div>
          )}

          {viewMode === 'updates' && (
            <div className="max-w-4xl mx-auto">
              <DevelopmentUpdates />
            </div>
          )}
        </div>
      </section>
      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary to-coral-warmth">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-6">
            <Icon name="Users" size={32} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold text-white mb-4">
            Join the Expedition
          </h2>
          <p className="text-xl text-white/90 mb-8 leading-relaxed">
            Be part of our Antarctic adventure and help shape the future of Pudgy Penguins. 
            Your voice matters in our community-driven development.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              variant="secondary"
              size="lg"
              iconName="MessageSquare"
              iconPosition="left"
              className="bg-white text-primary hover:bg-white/90"
            >
              Join Discord
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="Bell"
              iconPosition="left"
              className="border-white text-white hover:bg-white/10"
            >
              Get Updates
            </Button>
          </div>
        </div>
      </section>
      {/* Footer */}
      <footer className="bg-deep-ocean text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center space-x-3 mb-4">
                <div className="w-10 h-10 bg-gradient-to-br from-primary to-coral-warmth rounded-full flex items-center justify-center">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="text-white">
                    <path d="M12 2C8.5 2 6 4.5 6 8c0 2 1 4 2 5.5L7 18c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2l-1-4.5C17 12 18 10 18 8c0-3.5-2.5-6-6-6z" fill="currentColor"/>
                    <circle cx="10" cy="8" r="1" fill="white"/>
                    <circle cx="14" cy="8" r="1" fill="white"/>
                  </svg>
                </div>
                <div>
                  <h3 className="text-lg font-bold font-accent">Pudgy Penguins Hub</h3>
                  <p className="text-sm text-white/70">Antarctic Expedition Roadmap</p>
                </div>
              </div>
              <p className="text-white/70 leading-relaxed">
                Follow our journey as we build the ultimate penguin ecosystem, 
                one milestone at a time. Together, we're creating something extraordinary.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#" className="block text-white/70 hover:text-white transition-colors">Timeline</a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors">Community Voting</a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors">Celebrations</a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors">Dev Updates</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <div className="space-y-2">
                <a href="#" className="block text-white/70 hover:text-white transition-colors">Discord</a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors">Twitter</a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors">GitHub</a>
                <a href="#" className="block text-white/70 hover:text-white transition-colors">Newsletter</a>
              </div>
            </div>
          </div>
          
          <div className="border-t border-white/20 mt-8 pt-8 text-center">
            <p className="text-white/70">
              © {new Date()?.getFullYear()} Pudgy Penguins Hub. All rights reserved. Built with ❄️ by the community.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default RoadmapExperience;