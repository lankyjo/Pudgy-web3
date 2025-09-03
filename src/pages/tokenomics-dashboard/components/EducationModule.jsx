import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EducationModule = () => {
  const [activeLesson, setActiveLesson] = useState(0);

  const lessons = [
    {
      id: 1,
      title: "What is Tokenomics?",
      icon: "BookOpen",
      difficulty: "Beginner",
      duration: "5 min",
      completed: true,
      content: `Think of tokenomics like the rules of a penguin colony! 🐧\n\nJust like how penguins share fish and take care of their community, tokenomics is about how tokens (digital coins) work in our Pudgy Penguins ecosystem.\n\nKey concepts:\n• Supply: How many PENGU tokens exist (like counting penguins in the colony)\n• Demand: How much people want PENGU tokens (like how much fish penguins want)\n• Utility: What you can do with tokens (like what penguins can do with fish - eat, trade, save)\n\nWhen more penguins want fish but there's limited fish, the fish becomes more valuable. Same with tokens!`,
      quiz: {
        question: "What happens when demand for tokens increases but supply stays the same?",
        options: ["Price goes down", "Price goes up", "Nothing happens", "Penguins get sad"],
        correct: 1
      }
    },
    {
      id: 2,
      title: "Understanding Staking",
      icon: "Lock",
      difficulty: "Beginner",
      duration: "7 min",
      completed: true,
      content: `Staking is like penguins storing fish for winter! 🐧❄️\n\nWhen you stake your PENGU tokens, you're basically saying:\n"I'll keep these tokens locked up for a while, and in return, give me more tokens as a reward!"\n\nIt's like putting your fish in a special ice cave:\n• Your fish stays safe and frozen\n• Over time, more fish magically appear (rewards!)\n• But you can't eat the fish immediately (locked period)\n• The longer you wait, the more fish you get\n\nStaking helps the entire penguin colony by:\n• Reducing tokens in circulation (less fish swimming around)\n• Making the network more secure\n• Rewarding loyal community members`,
      quiz: {
        question: "What is the main benefit of staking tokens?",
        options: ["Immediate access to tokens", "Earning rewards over time", "Selling tokens faster", "Making penguins happy"],
        correct: 1
      }
    },
    {
      id: 3,
      title: "Governance & Voting",
      icon: "Vote",
      difficulty: "Intermediate",
      duration: "8 min",
      completed: false,
      content: `Governance is like having a penguin parliament! 🐧🏛️\n\nIn our colony, every penguin (token holder) gets a voice in important decisions:\n\n• Should we build a new ice slide? (New features)\n• How should we share the fish? (Token distribution)\n• Where should we explore next? (Roadmap decisions)\n• Who should lead the fishing expedition? (Team decisions)\n\nYour voting power depends on:\n• How many PENGU tokens you hold\n• How many NFTs you own\n• How long you've been staking\n\nIt's democracy, but with adorable penguins! Every vote matters because we're building this colony together.`,
      quiz: {
        question: "What determines your voting power in governance?",
        options: ["Only token holdings", "Only NFT ownership", "Tokens, NFTs, and staking duration", "Penguin cuteness level"],
        correct: 2
      }
    },
    {
      id: 4,
      title: "Yield Farming Basics",
      icon: "Sprout",
      difficulty: "Advanced",
      duration: "10 min",
      completed: false,
      content: `Yield farming is like penguins becoming fish farmers! 🐧🐟\n\nInstead of just catching fish, smart penguins learn to:\n• Provide liquidity (put fish in community pools)\n• Earn trading fees (get rewards when other penguins trade)\n• Compound rewards (use earned fish to catch even more fish)\n\nLiquidity pools are like community fish ponds:\n• You contribute PENGU + ETH tokens\n• Other penguins trade using your pond\n• You earn fees from every trade\n• Plus bonus PENGU rewards!\n\nRisks to consider:\n• Impermanent loss (fish prices change)\n• Smart contract risks (pond might have holes)\n• Market volatility (stormy weather affects fishing)\n\nAlways start small and learn as you waddle!`,
      quiz: {
        question: "What is the main risk in yield farming?",
        options: ["Guaranteed profits", "Impermanent loss", "Too many penguins", "Running out of ice"],
        correct: 1
      }
    }
  ];

  const currentLesson = lessons?.[activeLesson];
  const completedLessons = lessons?.filter(lesson => lesson?.completed)?.length;
  const progressPercentage = (completedLessons / lessons?.length) * 100;

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'Beginner': return 'text-penguin-belly bg-penguin-belly/10';
      case 'Intermediate': return 'text-aurora-gold bg-aurora-gold/10';
      case 'Advanced': return 'text-coral-warmth bg-coral-warmth/10';
      default: return 'text-muted-foreground bg-muted';
    }
  };

  return (
    <div className="bg-card rounded-xl p-6 ice-crystal-shadow">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-10 h-10 bg-aurora-gold rounded-full flex items-center justify-center">
          <Icon name="GraduationCap" size={20} className="text-deep-ocean" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-foreground">Penguin Economics 101</h3>
          <p className="text-sm text-muted-foreground">Learn DeFi through penguin analogies</p>
        </div>
      </div>
      {/* Progress Overview */}
      <div className="bg-arctic-blue rounded-lg p-4 mb-6">
        <div className="flex items-center justify-between mb-3">
          <div>
            <div className="text-sm text-muted-foreground mb-1">Learning Progress</div>
            <div className="text-2xl font-bold text-foreground">{completedLessons}/{lessons?.length} Lessons</div>
          </div>
          <div className="text-right">
            <div className="text-sm text-muted-foreground mb-1">Completion</div>
            <div className="text-xl font-semibold text-penguin-belly">{Math.round(progressPercentage)}%</div>
          </div>
        </div>
        <div className="w-full bg-ice-sheet rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-penguin-belly to-aurora-gold h-3 rounded-full transition-all duration-500 penguin-waddle"
            style={{ width: `${progressPercentage}%` }}
          ></div>
        </div>
      </div>
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Lesson List */}
        <div className="lg:col-span-1">
          <h4 className="text-lg font-semibold text-foreground mb-4">Course Modules</h4>
          <div className="space-y-2">
            {lessons?.map((lesson, index) => (
              <button
                key={lesson?.id}
                onClick={() => setActiveLesson(index)}
                className={`w-full text-left p-3 rounded-lg transition-all duration-300 ${
                  activeLesson === index
                    ? 'bg-primary text-primary-foreground shadow-ice'
                    : 'bg-arctic-blue hover:bg-ice-sheet'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    lesson?.completed ? 'bg-penguin-belly' : 'bg-muted'
                  }`}>
                    <Icon 
                      name={lesson?.completed ? "Check" : lesson?.icon} 
                      size={16} 
                      className="text-white" 
                    />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-sm">{lesson?.title}</div>
                    <div className="flex items-center space-x-2 mt-1">
                      <span className={`px-2 py-0.5 rounded-full text-xs ${getDifficultyColor(lesson?.difficulty)}`}>
                        {lesson?.difficulty}
                      </span>
                      <span className="text-xs text-muted-foreground">{lesson?.duration}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Lesson Content */}
        <div className="lg:col-span-2">
          <div className="bg-arctic-blue rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h4 className="text-xl font-bold text-foreground">{currentLesson?.title}</h4>
                <div className="flex items-center space-x-3 mt-2">
                  <span className={`px-3 py-1 rounded-full text-sm ${getDifficultyColor(currentLesson?.difficulty)}`}>
                    {currentLesson?.difficulty}
                  </span>
                  <span className="text-sm text-muted-foreground flex items-center space-x-1">
                    <Icon name="Clock" size={14} />
                    <span>{currentLesson?.duration}</span>
                  </span>
                </div>
              </div>
              {currentLesson?.completed && (
                <div className="w-10 h-10 bg-penguin-belly rounded-full flex items-center justify-center">
                  <Icon name="Check" size={20} className="text-white" />
                </div>
              )}
            </div>

            <div className="prose prose-sm max-w-none mb-6">
              <div className="text-foreground whitespace-pre-line leading-relaxed">
                {currentLesson?.content}
              </div>
            </div>

            {/* Quiz Section */}
            <div className="bg-ice-sheet rounded-lg p-4 mb-4">
              <h5 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                <Icon name="HelpCircle" size={16} />
                <span>Quick Quiz</span>
              </h5>
              <div className="mb-3">
                <p className="text-sm text-foreground mb-3">{currentLesson?.quiz?.question}</p>
                <div className="space-y-2">
                  {currentLesson?.quiz?.options?.map((option, index) => (
                    <button
                      key={index}
                      className="w-full text-left p-2 rounded border border-border hover:bg-background transition-colors duration-200"
                    >
                      <span className="text-sm text-foreground">{String.fromCharCode(65 + index)}. {option}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between">
              <Button
                variant="outline"
                disabled={activeLesson === 0}
                onClick={() => setActiveLesson(Math.max(0, activeLesson - 1))}
                iconName="ChevronLeft"
                iconPosition="left"
              >
                Previous
              </Button>
              
              <div className="flex items-center space-x-2">
                <span className="text-sm text-muted-foreground">
                  {activeLesson + 1} of {lessons?.length}
                </span>
              </div>

              <Button
                variant="default"
                disabled={activeLesson === lessons?.length - 1}
                onClick={() => setActiveLesson(Math.min(lessons?.length - 1, activeLesson + 1))}
                iconName="ChevronRight"
                iconPosition="right"
                className="bg-gradient-to-r from-primary to-penguin-belly"
              >
                Next
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EducationModule;