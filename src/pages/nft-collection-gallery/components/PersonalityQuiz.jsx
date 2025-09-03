import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const PersonalityQuiz = ({ isOpen, onClose, onComplete }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});

  const questions = [
    {
      id: 1,
      question: "What\'s your ideal way to spend a weekend?",
      options: [
        { id: 'a', text: 'Exploring new places and adventures', traits: ['adventurous', 'explorer'] },
        { id: 'b', text: 'Relaxing at home with a good book', traits: ['calm', 'intellectual'] },
        { id: 'c', text: 'Hanging out with friends and family', traits: ['social', 'friendly'] },
        { id: 'd', text: 'Working on creative projects', traits: ['creative', 'artistic'] }
      ]
    },
    {
      id: 2,
      question: "Which superpower would you choose?",
      options: [
        { id: 'a', text: 'Flying to see the world', traits: ['adventurous', 'free-spirited'] },
        { id: 'b', text: 'Mind reading to understand others', traits: ['empathetic', 'wise'] },
        { id: 'c', text: 'Super strength to help people', traits: ['helpful', 'strong'] },
        { id: 'd', text: 'Invisibility for peaceful moments', traits: ['mysterious', 'calm'] }
      ]
    },
    {
      id: 3,
      question: "What\'s your favorite type of weather?",
      options: [
        { id: 'a', text: 'Sunny and warm', traits: ['cheerful', 'energetic'] },
        { id: 'b', text: 'Cool and breezy', traits: ['balanced', 'thoughtful'] },
        { id: 'c', text: 'Snowy and magical', traits: ['dreamy', 'unique'] },
        { id: 'd', text: 'Rainy and cozy', traits: ['introspective', 'peaceful'] }
      ]
    },
    {
      id: 4,
      question: "How do you handle challenges?",
      options: [
        { id: 'a', text: 'Face them head-on with confidence', traits: ['brave', 'determined'] },
        { id: 'b', text: 'Think through all possibilities first', traits: ['strategic', 'wise'] },
        { id: 'c', text: 'Ask friends for help and support', traits: ['collaborative', 'social'] },
        { id: 'd', text: 'Find creative solutions', traits: ['innovative', 'creative'] }
      ]
    },
    {
      id: 5,
      question: "What motivates you most?",
      options: [
        { id: 'a', text: 'Making a positive impact', traits: ['altruistic', 'inspiring'] },
        { id: 'b', text: 'Learning and growing', traits: ['curious', 'intellectual'] },
        { id: 'c', text: 'Building meaningful relationships', traits: ['loving', 'social'] },
        { id: 'd', text: 'Expressing your unique self', traits: ['authentic', 'creative'] }
      ]
    }
  ];

  const handleAnswer = (optionId) => {
    const newAnswers = { ...answers, [currentQuestion]: optionId };
    setAnswers(newAnswers);

    if (currentQuestion < questions?.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Calculate personality and find matching penguin
      const personalityTraits = calculatePersonality(newAnswers);
      const matchedPenguin = findMatchingPenguin(personalityTraits);
      onComplete(matchedPenguin, personalityTraits);
      handleClose();
    }
  };

  const calculatePersonality = (answers) => {
    const traitCounts = {};
    
    Object.entries(answers)?.forEach(([questionIndex, optionId]) => {
      const question = questions?.[parseInt(questionIndex)];
      const option = question?.options?.find(opt => opt?.id === optionId);
      
      option?.traits?.forEach(trait => {
        traitCounts[trait] = (traitCounts?.[trait] || 0) + 1;
      });
    });

    // Get top 3 traits
    return Object.entries(traitCounts)?.sort(([,a], [,b]) => b - a)?.slice(0, 3)?.map(([trait]) => trait);
  };

  const findMatchingPenguin = (traits) => {
    // Mock penguin matching logic
    const penguinPersonalities = {
      adventurous: { id: 1234, name: 'Explorer Pete', description: 'Always ready for the next adventure!' },
      creative: { id: 5678, name: 'Artsy Anna', description: 'Sees beauty in everything and creates magic!' },
      social: { id: 9012, name: 'Friendly Fred', description: 'The life of every penguin party!' },
      calm: { id: 3456, name: 'Zen Zoe', description: 'Brings peace and wisdom to the colony!' },
      wise: { id: 7890, name: 'Sage Sam', description: 'The go-to penguin for advice and guidance!' }
    };

    const primaryTrait = traits?.[0];
    return penguinPersonalities?.[primaryTrait] || penguinPersonalities?.social;
  };

  const handleClose = () => {
    setCurrentQuestion(0);
    setAnswers({});
    onClose();
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  if (!isOpen) return null;

  const progress = ((currentQuestion + 1) / questions?.length) * 100;

  return (
    <div className="fixed inset-0 bg-deep-ocean/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl border border-border max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="p-6 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-foreground flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-coral-warmth rounded-full flex items-center justify-center">
                <Icon name="Heart" size={20} className="text-white" />
              </div>
              <span>Find Your Penguin Match</span>
            </h2>
            <Button variant="ghost" size="icon" onClick={handleClose}>
              <Icon name="X" size={20} />
            </Button>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-muted rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-primary to-coral-warmth h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-muted-foreground mt-2">
            <span>Question {currentQuestion + 1} of {questions?.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
        </div>

        {/* Question Content */}
        <div className="p-6">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-arctic-blue to-ice-sheet rounded-full flex items-center justify-center mx-auto mb-4">
              <Icon name="HelpCircle" size={32} className="text-primary" />
            </div>
            <h3 className="text-xl font-semibold text-foreground mb-2">
              {questions?.[currentQuestion]?.question}
            </h3>
            <p className="text-muted-foreground">
              Choose the option that best describes you
            </p>
          </div>

          {/* Answer Options */}
          <div className="space-y-3">
            {questions?.[currentQuestion]?.options?.map((option) => (
              <Button
                key={option?.id}
                variant="outline"
                className="w-full p-4 h-auto text-left justify-start hover:bg-primary/5 hover:border-primary/20 transition-all duration-200"
                onClick={() => handleAnswer(option?.id)}
              >
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-primary font-medium text-sm">
                      {option?.id?.toUpperCase()}
                    </span>
                  </div>
                  <span className="text-foreground font-medium">
                    {option?.text}
                  </span>
                </div>
              </Button>
            ))}
          </div>

          {/* Navigation */}
          <div className="flex justify-between mt-8">
            <Button
              variant="ghost"
              onClick={goBack}
              disabled={currentQuestion === 0}
              iconName="ChevronLeft"
              iconPosition="left"
            >
              Previous
            </Button>
            <Button variant="ghost" onClick={handleClose}>
              Skip Quiz
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PersonalityQuiz;