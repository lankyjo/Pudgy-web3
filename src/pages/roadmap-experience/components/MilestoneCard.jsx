import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

import Button from '../../../components/ui/Button';

const MilestoneCard = ({ milestone, isActive, onExpand }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleExpand = () => {
    setIsExpanded(!isExpanded);
    onExpand && onExpand(milestone?.id);
  };

  const getStatusIcon = () => {
    switch (milestone?.status) {
      case 'completed':
        return 'CheckCircle';
      case 'in-progress':
        return 'Clock';
      case 'upcoming':
        return 'Circle';
      default:
        return 'Circle';
    }
  };

  const getStatusColor = () => {
    switch (milestone?.status) {
      case 'completed':
        return 'text-penguin-belly';
      case 'in-progress':
        return 'text-aurora-gold';
      case 'upcoming':
        return 'text-penguin-gray';
      default:
        return 'text-penguin-gray';
    }
  };

  return (
    <div className={`relative bg-card rounded-xl border border-border transition-all duration-300 ${
      isActive ? 'shadow-lg scale-105 border-primary' : 'shadow-sm hover:shadow-md'
    }`}>
      {/* Status Badge */}
      <div className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-medium ${
        milestone?.status === 'completed' 
          ? 'bg-penguin-belly text-white' 
          : milestone?.status === 'in-progress' ?'bg-aurora-gold text-white' :'bg-penguin-gray text-white'
      }`}>
        {milestone?.status === 'completed' ? 'Colony Established' : 
         milestone?.status === 'in-progress' ? 'Expedition Active' : 'Uncharted Territory'}
      </div>
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
              milestone?.status === 'completed' 
                ? 'bg-penguin-belly/10' 
                : milestone?.status === 'in-progress' ?'bg-aurora-gold/10' :'bg-penguin-gray/10'
            }`}>
              <Icon 
                name={getStatusIcon()} 
                size={20} 
                className={getStatusColor()}
              />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-foreground">{milestone?.title}</h3>
              <p className="text-sm text-muted-foreground">{milestone?.quarter}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleExpand}
            className="shrink-0"
          >
            <Icon 
              name={isExpanded ? "ChevronUp" : "ChevronDown"} 
              size={20}
              className="transition-transform duration-300"
            />
          </Button>
        </div>

        {/* Progress Bar */}
        {milestone?.progress !== undefined && (
          <div className="mb-4">
            <div className="flex justify-between items-center mb-2">
              <span className="text-sm font-medium text-foreground">Progress</span>
              <span className="text-sm text-muted-foreground">{milestone?.progress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  milestone?.status === 'completed' 
                    ? 'bg-penguin-belly' :'bg-gradient-to-r from-primary to-aurora-gold'
                }`}
                style={{ width: `${milestone?.progress}%` }}
              />
            </div>
          </div>
        )}

        {/* Description */}
        <p className="text-muted-foreground mb-4 leading-relaxed">
          {milestone?.description}
        </p>

        {/* Key Features */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-4">
          {milestone?.features?.slice(0, isExpanded ? milestone?.features?.length : 2)?.map((feature, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Icon name="Snowflake" size={14} className="text-primary shrink-0" />
              <span className="text-sm text-foreground">{feature}</span>
            </div>
          ))}
        </div>

        {/* Expanded Content */}
        {isExpanded && (
          <div className="space-y-4 border-t border-border pt-4">
            {/* Community Impact */}
            {milestone?.communityImpact && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center">
                  <Icon name="Users" size={16} className="mr-2 text-primary" />
                  Community Impact
                </h4>
                <p className="text-sm text-muted-foreground">{milestone?.communityImpact}</p>
              </div>
            )}

            {/* Resources Required */}
            {milestone?.resources && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center">
                  <Icon name="Zap" size={16} className="mr-2 text-aurora-gold" />
                  Resources Required
                </h4>
                <div className="flex flex-wrap gap-2">
                  {milestone?.resources?.map((resource, index) => (
                    <span 
                      key={index}
                      className="px-2 py-1 bg-muted rounded-md text-xs text-muted-foreground"
                    >
                      {resource}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Timeline */}
            {milestone?.timeline && (
              <div>
                <h4 className="text-sm font-semibold text-foreground mb-2 flex items-center">
                  <Icon name="Calendar" size={16} className="mr-2 text-coral-warmth" />
                  Timeline
                </h4>
                <p className="text-sm text-muted-foreground">{milestone?.timeline}</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-2 pt-2">
              {milestone?.status === 'completed' && (
                <Button variant="outline" size="sm" iconName="ExternalLink" iconPosition="right">
                  View Details
                </Button>
              )}
              {milestone?.status === 'in-progress' && (
                <Button variant="outline" size="sm" iconName="Bell" iconPosition="left">
                  Get Updates
                </Button>
              )}
              <Button variant="ghost" size="sm" iconName="Share2" iconPosition="left">
                Share
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MilestoneCard;