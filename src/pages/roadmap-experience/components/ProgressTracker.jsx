import React from 'react';
import Icon from '../../../components/AppIcon';

const ProgressTracker = ({ currentPhase, overallProgress }) => {
  const phases = [
    {
      id: 'genesis',
      name: 'Genesis Colony',
      status: 'completed',
      progress: 100,
      icon: 'Flag',
      description: 'Initial NFT launch and community formation'
    },
    {
      id: 'expansion',
      name: 'Territory Expansion',
      status: 'completed',
      progress: 100,
      icon: 'Map',
      description: 'Marketplace integration and partnerships'
    },
    {
      id: 'ecosystem',
      name: 'Ecosystem Development',
      status: 'in-progress',
      progress: 75,
      icon: 'Zap',
      description: 'Mobile app, gaming, and utility features'
    },
    {
      id: 'metaverse',
      name: 'Metaverse Integration',
      status: 'upcoming',
      progress: 25,
      icon: 'Globe',
      description: 'Virtual worlds and AR experiences'
    },
    {
      id: 'future',
      name: 'Future Horizons',
      status: 'upcoming',
      progress: 0,
      icon: 'Rocket',
      description: 'Community-driven innovations'
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
        return 'text-penguin-belly bg-penguin-belly/10 border-penguin-belly/20';
      case 'in-progress':
        return 'text-aurora-gold bg-aurora-gold/10 border-aurora-gold/20';
      case 'upcoming':
        return 'text-penguin-gray bg-penguin-gray/10 border-penguin-gray/20';
      default:
        return 'text-muted-foreground bg-muted border-border';
    }
  };

  const getConnectorColor = (status) => {
    switch (status) {
      case 'completed':
        return 'bg-penguin-belly';
      case 'in-progress':
        return 'bg-gradient-to-b from-penguin-belly to-aurora-gold';
      case 'upcoming':
        return 'bg-penguin-gray/30';
      default:
        return 'bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground flex items-center mb-2">
          <Icon name="TrendingUp" size={20} className="mr-2 text-primary" />
          Expedition Progress
        </h3>
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">Overall Journey Completion</span>
          <span className="font-semibold text-foreground">{overallProgress}%</span>
        </div>
        <div className="w-full bg-muted rounded-full h-3 mt-2">
          <div 
            className="h-3 rounded-full bg-gradient-to-r from-primary via-penguin-belly to-aurora-gold transition-all duration-1000"
            style={{ width: `${overallProgress}%` }}
          />
        </div>
      </div>
      {/* Phase Timeline */}
      <div className="relative">
        {phases?.map((phase, index) => (
          <div key={phase?.id} className="relative">
            {/* Connector Line */}
            {index < phases?.length - 1 && (
              <div 
                className={`absolute left-6 top-12 w-0.5 h-16 ${getConnectorColor(phase?.status)}`}
              />
            )}
            
            {/* Phase Item */}
            <div className={`flex items-start space-x-4 pb-6 ${
              currentPhase === phase?.id ? 'scale-105' : ''
            } transition-transform duration-300`}>
              {/* Icon */}
              <div className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${getStatusColor(phase?.status)} ${
                currentPhase === phase?.id ? 'ring-2 ring-primary ring-offset-2 ring-offset-background' : ''
              }`}>
                <Icon 
                  name={phase?.icon} 
                  size={20}
                  className={phase?.status === 'completed' ? 'text-penguin-belly' : 
                           phase?.status === 'in-progress' ? 'text-aurora-gold' : 'text-penguin-gray'}
                />
              </div>
              
              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h4 className={`font-semibold ${
                    currentPhase === phase?.id ? 'text-primary' : 'text-foreground'
                  }`}>
                    {phase?.name}
                  </h4>
                  <span className="text-sm font-medium text-muted-foreground">
                    {phase?.progress}%
                  </span>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3">
                  {phase?.description}
                </p>
                
                {/* Progress Bar */}
                <div className="w-full bg-muted rounded-full h-2">
                  <div 
                    className={`h-2 rounded-full transition-all duration-500 ${
                      phase?.status === 'completed' 
                        ? 'bg-penguin-belly' 
                        : phase?.status === 'in-progress' ?'bg-gradient-to-r from-aurora-gold to-primary' :'bg-penguin-gray/50'
                    }`}
                    style={{ width: `${phase?.progress}%` }}
                  />
                </div>
                
                {/* Status Badge */}
                <div className="mt-2">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                    phase?.status === 'completed' 
                      ? 'bg-penguin-belly text-white' 
                      : phase?.status === 'in-progress' ?'bg-aurora-gold text-white' :'bg-penguin-gray text-white'
                  }`}>
                    {phase?.status === 'completed' && <Icon name="Check" size={12} className="mr-1" />}
                    {phase?.status === 'in-progress' && <Icon name="Clock" size={12} className="mr-1" />}
                    {phase?.status === 'upcoming' && <Icon name="Calendar" size={12} className="mr-1" />}
                    {phase?.status === 'completed' ? 'Established' : 
                     phase?.status === 'in-progress' ? 'Active' : 'Planned'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Summary Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-xl font-bold text-penguin-belly">2</div>
            <div className="text-xs text-muted-foreground">Completed</div>
          </div>
          <div>
            <div className="text-xl font-bold text-aurora-gold">1</div>
            <div className="text-xs text-muted-foreground">In Progress</div>
          </div>
          <div>
            <div className="text-xl font-bold text-penguin-gray">2</div>
            <div className="text-xs text-muted-foreground">Upcoming</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;