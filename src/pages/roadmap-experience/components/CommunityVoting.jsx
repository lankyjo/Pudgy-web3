import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';

const CommunityVoting = () => {
  const [selectedProposal, setSelectedProposal] = useState(null);
  const [showSubmitForm, setShowSubmitForm] = useState(false);
  const [newProposal, setNewProposal] = useState({
    title: '',
    description: '',
    category: 'feature'
  });

  const proposals = [
    {
      id: 1,
      title: "Mobile AR Penguin Experience",
      description: "Augmented reality features allowing users to place virtual penguins in real-world environments through mobile app.",
      author: "PenguinLover42",
      votes: 1247,
      userVoted: false,
      category: "feature",
      status: "voting",
      timeLeft: "5 days"
    },
    {
      id: 2,
      title: "Penguin Breeding Mechanics",
      description: "Allow holders to breed their penguins to create unique offspring with combined traits and new characteristics.",
      author: "CryptoWaddler",
      votes: 892,
      userVoted: true,
      category: "gameplay",
      status: "voting",
      timeLeft: "12 days"
    },
    {
      id: 3,
      title: "Physical Penguin Plushies",
      description: "Limited edition physical plushie toys based on popular penguin NFTs, available exclusively to holders.",
      author: "FluffyCollector",
      votes: 2156,
      userVoted: false,
      category: "merchandise",
      status: "approved",
      timeLeft: "Approved"
    },
    {
      id: 4,
      title: "Penguin Racing Mini-Game",
      description: "Interactive racing game where penguins compete on ice tracks with different abilities based on their traits.",
      author: "GameDevPenguin",
      votes: 634,
      userVoted: false,
      category: "gaming",
      status: "voting",
      timeLeft: "8 days"
    }
  ];

  const handleVote = (proposalId) => {
    // Mock voting functionality
    console.log(`Voted for proposal ${proposalId}`);
  };

  const handleSubmitProposal = (e) => {
    e?.preventDefault();
    console.log('New proposal submitted:', newProposal);
    setShowSubmitForm(false);
    setNewProposal({ title: '', description: '', category: 'feature' });
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'feature': return 'Sparkles';
      case 'gameplay': return 'Gamepad2';
      case 'merchandise': return 'ShoppingBag';
      case 'gaming': return 'Trophy';
      default: return 'Lightbulb';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'feature': return 'text-primary bg-primary/10';
      case 'gameplay': return 'text-penguin-belly bg-penguin-belly/10';
      case 'merchandise': return 'text-coral-warmth bg-coral-warmth/10';
      case 'gaming': return 'text-aurora-gold bg-aurora-gold/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-xl border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-foreground flex items-center">
            <Icon name="Vote" size={20} className="mr-2 text-primary" />
            Community Proposals
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            Shape the future of Pudgy Penguins together
          </p>
        </div>
        <Button
          variant="default"
          size="sm"
          iconName="Plus"
          iconPosition="left"
          onClick={() => setShowSubmitForm(true)}
        >
          Submit Proposal
        </Button>
      </div>
      {/* Proposal Submission Form */}
      {showSubmitForm && (
        <div className="mb-6 p-4 bg-muted rounded-lg border border-border">
          <h4 className="font-semibold text-foreground mb-4">Submit New Proposal</h4>
          <form onSubmit={handleSubmitProposal} className="space-y-4">
            <Input
              label="Proposal Title"
              type="text"
              placeholder="Enter your proposal title"
              value={newProposal?.title}
              onChange={(e) => setNewProposal({...newProposal, title: e?.target?.value})}
              required
            />
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Description
              </label>
              <textarea
                className="w-full p-3 border border-border rounded-lg bg-input text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                rows={4}
                placeholder="Describe your proposal in detail..."
                value={newProposal?.description}
                onChange={(e) => setNewProposal({...newProposal, description: e?.target?.value})}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                Category
              </label>
              <select
                className="w-full p-3 border border-border rounded-lg bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                value={newProposal?.category}
                onChange={(e) => setNewProposal({...newProposal, category: e?.target?.value})}
              >
                <option value="feature">Feature</option>
                <option value="gameplay">Gameplay</option>
                <option value="merchandise">Merchandise</option>
                <option value="gaming">Gaming</option>
              </select>
            </div>
            <div className="flex space-x-2">
              <Button type="submit" variant="default" size="sm">
                Submit Proposal
              </Button>
              <Button 
                type="button" 
                variant="outline" 
                size="sm"
                onClick={() => setShowSubmitForm(false)}
              >
                Cancel
              </Button>
            </div>
          </form>
        </div>
      )}
      {/* Proposals List */}
      <div className="space-y-4">
        {proposals?.map((proposal) => (
          <div
            key={proposal?.id}
            className={`p-4 rounded-lg border transition-all duration-300 ${
              selectedProposal === proposal?.id
                ? 'border-primary bg-primary/5' :'border-border hover:border-primary/50'
            }`}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(proposal?.category)}`}>
                    <Icon name={getCategoryIcon(proposal?.category)} size={12} className="inline mr-1" />
                    {proposal?.category}
                  </span>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                    proposal?.status === 'approved' ?'bg-penguin-belly text-white' :'bg-aurora-gold text-white'
                  }`}>
                    {proposal?.status === 'approved' ? 'Approved' : 'Voting'}
                  </span>
                </div>
                <h4 className="font-semibold text-foreground mb-2">{proposal?.title}</h4>
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {proposal?.description}
                </p>
                <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                  <span>By {proposal?.author}</span>
                  <span>•</span>
                  <span>{proposal?.timeLeft}</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="flex items-center space-x-2">
                  <Icon name="ThumbsUp" size={16} className="text-penguin-belly" />
                  <span className="text-sm font-medium text-foreground">
                    {proposal?.votes?.toLocaleString()} votes
                  </span>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                {proposal?.status === 'voting' && (
                  <Button
                    variant={proposal?.userVoted ? "secondary" : "default"}
                    size="sm"
                    iconName={proposal?.userVoted ? "Check" : "ThumbsUp"}
                    iconPosition="left"
                    onClick={() => handleVote(proposal?.id)}
                    disabled={proposal?.userVoted}
                  >
                    {proposal?.userVoted ? 'Voted' : 'Vote'}
                  </Button>
                )}
                <Button
                  variant="ghost"
                  size="sm"
                  iconName="MessageCircle"
                  iconPosition="left"
                >
                  Discuss
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* Voting Stats */}
      <div className="mt-6 pt-4 border-t border-border">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-primary">12</div>
            <div className="text-xs text-muted-foreground">Active Proposals</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-penguin-belly">8</div>
            <div className="text-xs text-muted-foreground">Approved</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-aurora-gold">5,247</div>
            <div className="text-xs text-muted-foreground">Total Votes</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-coral-warmth">1,892</div>
            <div className="text-xs text-muted-foreground">Participants</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommunityVoting;