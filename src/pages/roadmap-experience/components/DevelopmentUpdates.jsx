import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';

const DevelopmentUpdates = () => {
  const [selectedUpdate, setSelectedUpdate] = useState(null);

  const updates = [
    {
      id: 1,
      title: "Mobile App Development Progress",
      date: "December 28, 2024",
      author: "Dev Team",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face",
      category: "development",
      status: "in-progress",
      progress: 85,
      summary: "Significant progress on mobile app with AR features and wallet integration nearing completion.",
      details: `Our mobile development team has made substantial progress this quarter. The AR penguin placement feature is now fully functional in beta testing, allowing users to place their NFT penguins in real-world environments through their phone cameras.

Key achievements this month:
• Completed wallet integration with MetaMask Mobile and WalletConnect
• Implemented push notifications for community events and trading alerts  
• Optimized AR rendering for better performance on mid-range devices
• Added offline mode for viewing owned NFTs without internet connection

Current challenges:
• iOS App Store review process taking longer than expected
• Fine-tuning AR lighting to match real-world environments
• Balancing battery usage during extended AR sessions

Next month's focus will be on final bug fixes and preparing for public beta launch.`,
      techStack: ["React Native", "ARKit", "ARCore", "Web3.js"],
      attachments: [
        { type: "image", url: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&h=200&fit=crop", title: "AR Demo Screenshot" },
        { type: "video", url: "#", title: "Beta Testing Video" }
      ]
    },
    {
      id: 2,
      title: "Smart Contract Audit Results",
      date: "December 25, 2024",
      author: "Security Team",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
      category: "security",
      status: "completed",
      progress: 100,
      summary: "Comprehensive security audit completed with all critical issues resolved and recommendations implemented.",
      details: `We're pleased to announce the completion of our comprehensive smart contract security audit conducted by CertiK, one of the leading blockchain security firms.

Audit Scope:
• Main NFT contract and all associated functions
• Staking and rewards distribution mechanisms  
• Governance voting smart contracts
• Cross-chain bridge implementations

Results Summary:
• 0 Critical vulnerabilities found
• 2 Medium-risk issues identified and resolved
• 5 Low-risk optimizations implemented
• Gas optimization improvements reducing transaction costs by 15%

All identified issues have been addressed in the latest contract deployment. The audit report is now publicly available on our GitHub repository for full transparency.

This audit ensures our community can interact with our smart contracts with confidence, knowing they meet the highest security standards in the industry.`,
      techStack: ["Solidity", "OpenZeppelin", "Hardhat", "CertiK"],
      attachments: [
        { type: "document", url: "#", title: "Full Audit Report" },
        { type: "link", url: "#", title: "GitHub Repository" }
      ]
    },
    {
      id: 3,
      title: "Community Feedback Integration",
      date: "December 22, 2024",
      author: "Community Team",
      avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=40&h=40&fit=crop&crop=face",
      category: "community",
      status: "ongoing",
      progress: 60,
      summary: "Implementing community-requested features based on recent surveys and Discord feedback.",
      details: `Based on extensive community feedback collected through our recent survey (2,847 responses) and ongoing Discord discussions, we're implementing several highly-requested features.

Top Community Requests Implemented:
• Dark mode toggle for the main website (completed)
• Bulk NFT management tools for large holders (in progress)
• Enhanced rarity filtering and sorting options (completed)
• Community-driven roadmap voting system (in progress)

Survey Insights:
• 78% want more interactive community features
• 65% requested better mobile experience
• 52% interested in physical merchandise integration
• 43% want educational content about NFT utility

Currently Working On:
• Advanced portfolio analytics dashboard
• Community challenges and reward system
• Integration with popular Discord bots
• Improved onboarding experience for newcomers

We're committed to building features that truly serve our community's needs and will continue this feedback-driven development approach.`,
      techStack: ["React", "Discord API", "Analytics", "User Research"],
      attachments: [
        { type: "chart", url: "#", title: "Survey Results Dashboard" },
        { type: "document", url: "#", title: "Community Feedback Report" }
      ]
    }
  ];

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'development': return 'Code';
      case 'security': return 'Shield';
      case 'community': return 'Users';
      default: return 'FileText';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'development': return 'text-primary bg-primary/10';
      case 'security': return 'text-penguin-belly bg-penguin-belly/10';
      case 'community': return 'text-coral-warmth bg-coral-warmth/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-penguin-belly bg-penguin-belly/10';
      case 'in-progress': return 'text-aurora-gold bg-aurora-gold/10';
      case 'ongoing': return 'text-primary bg-primary/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  const getAttachmentIcon = (type) => {
    switch (type) {
      case 'image': return 'Image';
      case 'video': return 'Play';
      case 'document': return 'FileText';
      case 'chart': return 'BarChart3';
      case 'link': return 'ExternalLink';
      default: return 'Paperclip';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-foreground flex items-center mb-2">
          <Icon name="GitBranch" size={20} className="mr-2 text-primary" />
          Development Updates
        </h3>
        <p className="text-sm text-muted-foreground">
          Behind-the-scenes insights from our development team
        </p>
      </div>
      <div className="space-y-6">
        {updates?.map((update) => (
          <div
            key={update?.id}
            className={`border border-border rounded-lg p-4 transition-all duration-300 ${
              selectedUpdate === update?.id 
                ? 'ring-2 ring-primary shadow-lg' 
                : 'hover:shadow-md'
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start space-x-3">
                <Image
                  src={update?.avatar}
                  alt={update?.author}
                  className="w-10 h-10 rounded-full"
                />
                <div>
                  <h4 className="font-semibold text-foreground">{update?.title}</h4>
                  <div className="flex items-center space-x-2 mt-1">
                    <span className="text-sm text-muted-foreground">by {update?.author}</span>
                    <span className="text-muted-foreground">•</span>
                    <span className="text-sm text-muted-foreground">{update?.date}</span>
                  </div>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSelectedUpdate(
                  selectedUpdate === update?.id ? null : update?.id
                )}
              >
                <Icon 
                  name={selectedUpdate === update?.id ? "ChevronUp" : "ChevronDown"} 
                  size={20}
                />
              </Button>
            </div>

            {/* Tags and Progress */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(update?.category)}`}>
                  <Icon name={getCategoryIcon(update?.category)} size={12} className="inline mr-1" />
                  {update?.category}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(update?.status)}`}>
                  {update?.status}
                </span>
              </div>
              {update?.progress !== undefined && (
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-muted-foreground">{update?.progress}%</span>
                  <div className="w-16 bg-muted rounded-full h-2">
                    <div 
                      className="h-2 rounded-full bg-gradient-to-r from-primary to-penguin-belly transition-all duration-500"
                      style={{ width: `${update?.progress}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Summary */}
            <p className="text-muted-foreground mb-4 leading-relaxed">
              {update?.summary}
            </p>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-2 mb-4">
              {update?.techStack?.map((tech, index) => (
                <span 
                  key={index}
                  className="px-2 py-1 bg-muted rounded-md text-xs text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Expanded Content */}
            {selectedUpdate === update?.id && (
              <div className="space-y-4 border-t border-border pt-4">
                {/* Detailed Content */}
                <div className="prose prose-sm max-w-none">
                  {update?.details?.split('\n')?.map((paragraph, index) => (
                    <p key={index} className="text-muted-foreground leading-relaxed mb-3">
                      {paragraph}
                    </p>
                  ))}
                </div>

                {/* Attachments */}
                {update?.attachments && update?.attachments?.length > 0 && (
                  <div>
                    <h5 className="font-semibold text-foreground mb-2 flex items-center">
                      <Icon name="Paperclip" size={16} className="mr-2 text-primary" />
                      Attachments
                    </h5>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {update?.attachments?.map((attachment, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          iconName={getAttachmentIcon(attachment?.type)}
                          iconPosition="left"
                          className="justify-start"
                        >
                          {attachment?.title}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex justify-end space-x-2 pt-2">
                  <Button variant="ghost" size="sm" iconName="MessageCircle" iconPosition="left">
                    Discuss
                  </Button>
                  <Button variant="ghost" size="sm" iconName="Share2" iconPosition="left">
                    Share Update
                  </Button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
      {/* Subscribe to Updates */}
      <div className="mt-6 pt-4 border-t border-border text-center">
        <h4 className="font-semibold text-foreground mb-2">Stay Updated</h4>
        <p className="text-sm text-muted-foreground mb-4">
          Get notified about the latest development progress and behind-the-scenes updates
        </p>
        <div className="flex flex-col sm:flex-row gap-2 justify-center">
          <Button variant="default" iconName="Bell" iconPosition="left">
            Subscribe to Updates
          </Button>
          <Button variant="outline" iconName="MessageSquare" iconPosition="left">
            Join Developer Chat
          </Button>
        </div>
      </div>
    </div>
  );
};

export default DevelopmentUpdates;