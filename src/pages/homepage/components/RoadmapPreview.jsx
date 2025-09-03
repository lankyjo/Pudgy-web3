import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RoadmapPreview = () => {
  const [hoveredMilestone, setHoveredMilestone] = useState(null);

  const roadmapData = [
    {
      id: 1,
      phase: 'Phase 1',
      title: 'Colony Foundation',
      status: 'completed',
      date: 'Q1 2024',
      description: 'Launch of the original Pudgy Penguins collection with 10,000 unique NFTs.',
      achievements: [
        'NFT Collection Launch',
        'Community Discord Setup',
        'Initial Marketplace Integration',
        'Founding Team Assembly'
      ],
      icon: 'Flag',
      completionPercentage: 100
    },
    {
      id: 2,
      phase: 'Phase 2',
      title: 'Community Growth',
      status: 'completed',
      date: 'Q2 2024',
      description: 'Building the strongest penguin community in the NFT space.',
      achievements: [
        'Discord Community 50K+',
        'Celebrity Endorsements',
        'Merchandise Store Launch',
        'First Community Events'
      ],
      icon: 'Users',
      completionPercentage: 100
    },
    {
      id: 3,
      phase: 'Phase 3',
      title: 'Token Launch',
      status: 'completed',
      date: 'Q3 2024',
      description: 'Introduction of $PENGU token with staking and governance features.',
      achievements: [
        '$PENGU Token Launch',
        'Staking Platform',
        'Governance System',
        'DEX Listings'
      ],
      icon: 'Coins',
      completionPercentage: 100
    },
    {
      id: 4,
      phase: 'Phase 4',
      title: 'Ecosystem Expansion',
      status: 'in-progress',
      date: 'Q4 2024',
      description: 'Expanding the penguin universe with games, partnerships, and utilities.',
      achievements: [
        'Penguin Adventure Game',
        'Major Brand Partnerships',
        'Mobile App Launch',
        'Cross-chain Integration'
      ],
      icon: 'Gamepad2',
      completionPercentage: 75
    },
    {
      id: 5,
      phase: 'Phase 5',
      title: 'Metaverse Integration',
      status: 'upcoming',
      date: 'Q1 2025',
      description: 'Building the ultimate penguin metaverse experience.',
      achievements: [
        'Virtual Antarctica World',
        'VR/AR Experiences',
        'Land NFT Sales',
        'Metaverse Events'
      ],
      icon: 'Globe',
      completionPercentage: 0
    },
    {
      id: 6,
      phase: 'Phase 6',
      title: 'Global Adoption',
      status: 'upcoming',
      date: 'Q2 2025',
      description: 'Mainstream adoption and real-world utility expansion.',
      achievements: [
        'Real-world Partnerships',
        'Educational Initiatives',
        'Charity Programs',
        'Global Expansion'
      ],
      icon: 'Rocket',
      completionPercentage: 0
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-penguin-belly bg-penguin-belly/20';
      case 'in-progress': return 'text-aurora-gold bg-aurora-gold/20';
      case 'upcoming': return 'text-primary bg-primary/20';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return 'CheckCircle';
      case 'in-progress': return 'Clock';
      case 'upcoming': return 'Calendar';
      default: return 'Circle';
    }
  };

  const getIceBlockStyle = (status, percentage) => {
    if (status === 'completed') {
      return 'bg-gradient-to-b from-penguin-belly/30 to-penguin-belly/10 border-penguin-belly/50';
    } else if (status === 'in-progress') {
      return 'bg-gradient-to-b from-aurora-gold/30 to-aurora-gold/10 border-aurora-gold/50';
    } else {
      return 'bg-gradient-to-b from-primary/20 to-primary/5 border-primary/30';
    }
  };

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-background to-arctic-blue/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4 font-accent">
            Roadmap to Antarctica
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Our journey from a small colony to the most beloved penguin ecosystem in crypto. Each milestone brings us closer to our vision.
          </p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-penguin-belly via-aurora-gold to-primary rounded-full opacity-30"></div>

          <div className="space-y-12">
            {roadmapData?.map((milestone, index) => (
              <div
                key={milestone?.id}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                }`}
                onMouseEnter={() => setHoveredMilestone(milestone?.id)}
                onMouseLeave={() => setHoveredMilestone(null)}
              >
                {/* Content Card */}
                <div className={`w-5/12 ${index % 2 === 0 ? 'pr-8' : 'pl-8'}`}>
                  <div className={`bg-card rounded-2xl p-6 ice-crystal-shadow hover:shadow-xl transition-all duration-500 ${
                    hoveredMilestone === milestone?.id ? 'scale-105' : ''
                  } ${getIceBlockStyle(milestone?.status, milestone?.completionPercentage)}`}>
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm font-medium text-muted-foreground">
                        {milestone?.phase}
                      </span>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(milestone?.status)}`}>
                        {milestone?.status?.replace('-', ' ')}
                      </span>
                    </div>

                    <h3 className="text-2xl font-bold text-foreground mb-2">
                      {milestone?.title}
                    </h3>

                    <p className="text-muted-foreground mb-4 leading-relaxed">
                      {milestone?.description}
                    </p>

                    {/* Progress Bar */}
                    {milestone?.status === 'in-progress' && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-2">
                          <span className="text-muted-foreground">Progress</span>
                          <span className="font-medium text-foreground">{milestone?.completionPercentage}%</span>
                        </div>
                        <div className="w-full bg-muted rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-aurora-gold to-coral-warmth h-2 rounded-full transition-all duration-1000 penguin-waddle"
                            style={{ width: `${milestone?.completionPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    )}

                    {/* Achievements */}
                    <div className="space-y-2">
                      {milestone?.achievements?.map((achievement, achievementIndex) => (
                        <div key={achievementIndex} className="flex items-center space-x-2">
                          <Icon 
                            name={milestone?.status === 'completed' ? 'CheckCircle' : 
                                  milestone?.status === 'in-progress'&& achievementIndex < 2 ? 'CheckCircle' : 'Circle'} 
                            size={16} 
                            className={
                              milestone?.status === 'completed' ? 'text-penguin-belly' :
                              milestone?.status === 'in-progress'&& achievementIndex < 2 ? 'text-penguin-belly' : 'text-muted-foreground'
                            }
                          />
                          <span className={`text-sm ${
                            milestone?.status === 'completed' ? 'text-foreground' :
                            milestone?.status === 'in-progress' && achievementIndex < 2 ? 'text-foreground' :
                            'text-muted-foreground'
                          }`}>
                            {achievement}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 text-sm text-muted-foreground">
                      {milestone?.date}
                    </div>
                  </div>
                </div>

                {/* Timeline Node */}
                <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center border-4 transition-all duration-300 ${
                    getIceBlockStyle(milestone?.status, milestone?.completionPercentage)
                  } ${hoveredMilestone === milestone?.id ? 'scale-125 penguin-waddle' : ''}`}>
                    <Icon 
                      name={milestone?.icon} 
                      size={24} 
                      className={
                        milestone?.status === 'completed' ? 'text-penguin-belly' :
                        milestone?.status === 'in-progress'? 'text-aurora-gold' : 'text-primary'
                      }
                    />
                  </div>
                </div>

                {/* Empty space for opposite side */}
                <div className="w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-card rounded-2xl p-6 text-center ice-crystal-shadow">
            <div className="w-12 h-12 bg-penguin-belly/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="CheckCircle" size={24} className="text-penguin-belly" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">3</div>
            <div className="text-muted-foreground">Phases Completed</div>
          </div>

          <div className="bg-card rounded-2xl p-6 text-center ice-crystal-shadow">
            <div className="w-12 h-12 bg-aurora-gold/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Clock" size={24} className="text-aurora-gold" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">1</div>
            <div className="text-muted-foreground">Phase In Progress</div>
          </div>

          <div className="bg-card rounded-2xl p-6 text-center ice-crystal-shadow">
            <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="Calendar" size={24} className="text-primary" />
            </div>
            <div className="text-3xl font-bold text-foreground mb-2">2</div>
            <div className="text-muted-foreground">Upcoming Phases</div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12">
          <Link to="/roadmap-experience">
            <Button
              variant="default"
              size="lg"
              iconName="Map"
              iconPosition="left"
              className="bg-gradient-to-r from-primary to-coral-warmth hover:from-primary/90 hover:to-coral-warmth/90 penguin-waddle"
            >
              Explore Full Roadmap
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default RoadmapPreview;