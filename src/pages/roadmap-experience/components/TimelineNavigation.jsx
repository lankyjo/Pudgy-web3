import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const TimelineNavigation = ({ phases, activePhase, onPhaseChange }) => {
  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
        <Icon name="Map" size={20} className="mr-2 text-primary" />
        Antarctic Expedition Map
      </h3>
      <div className="space-y-3">
        {phases?.map((phase, index) => (
          <button
            key={phase?.id}
            onClick={() => onPhaseChange(phase?.id)}
            className={`w-full text-left p-3 rounded-lg transition-all duration-300 ${
              activePhase === phase?.id
                ? 'bg-primary text-primary-foreground shadow-md'
                : 'hover:bg-muted text-muted-foreground hover:text-foreground'
            }`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                  activePhase === phase?.id
                    ? 'bg-primary-foreground text-primary'
                    : 'bg-muted text-muted-foreground'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <div className="font-medium">{phase?.name}</div>
                  <div className={`text-xs ${
                    activePhase === phase?.id ? 'text-primary-foreground/80' : 'text-muted-foreground'
                  }`}>
                    {phase?.period}
                  </div>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  phase?.status === 'completed' 
                    ? 'bg-penguin-belly' 
                    : phase?.status === 'in-progress' ?'bg-aurora-gold'
                    : activePhase === phase?.id
                    ? 'bg-primary-foreground'
                    : 'bg-muted-foreground'
                }`} />
                <span className={`text-xs ${
                  activePhase === phase?.id ? 'text-primary-foreground' : 'text-muted-foreground'
                }`}>
                  {phase?.milestoneCount} milestones
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
      {/* Quick Actions */}
      <div className="mt-6 pt-4 border-t border-border space-y-2">
        <Button
          variant="outline"
          size="sm"
          fullWidth
          iconName="Bell"
          iconPosition="left"
        >
          Subscribe to Updates
        </Button>
        <Button
          variant="ghost"
          size="sm"
          fullWidth
          iconName="Download"
          iconPosition="left"
        >
          Download Roadmap
        </Button>
      </div>
    </div>
  );
};

export default TimelineNavigation;