import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const TraitSniper = ({ isOpen, onClose, onSearch }) => {
  const [selectedTraits, setSelectedTraits] = useState({});
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [rarityThreshold, setRarityThreshold] = useState('');
  const [results, setResults] = useState([]);
  const [isSearching, setIsSearching] = useState(false);

  const traitOptions = {
    'Background': ['Blue', 'Pink', 'Yellow', 'Green', 'Purple', 'Orange', 'Red', 'Gray'],
    'Body': ['Normal', 'Chubby', 'Skinny', 'Tall', 'Short', 'Muscular'],
    'Face': ['Normal', 'Cute', 'Cool', 'Winking', 'Surprised', 'Happy', 'Sleepy'],
    'Hat': ['None', 'Beanie', 'Cap', 'Crown', 'Headband', 'Helmet', 'Top Hat'],
    'Skin': ['Normal', 'Light Blue', 'Dark Blue', 'Pink', 'Yellow', 'Green']
  };

  const handleTraitChange = (category, trait, checked) => {
    setSelectedTraits(prev => ({
      ...prev,
      [category]: {
        ...prev?.[category],
        [trait]: checked
      }
    }));
  };

  const handleSearch = async () => {
    setIsSearching(true);
    
    // Mock search logic
    setTimeout(() => {
      const mockResults = [
        {
          id: 2341,
          image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=300&h=300&fit=crop',
          price: '1.8 ETH',
          floorPrice: '2.5 ETH',
          savings: '0.7 ETH',
          rarity: 'Rare',
          rarityScore: 245.6,
          traits: [
            { trait_type: 'Background', value: 'Blue', rarity: 12.5 },
            { trait_type: 'Hat', value: 'Crown', rarity: 3.2 },
            { trait_type: 'Face', value: 'Cool', rarity: 8.7 }
          ]
        },
        {
          id: 5672,
          image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=300&h=300&fit=crop',
          price: '2.1 ETH',
          floorPrice: '3.2 ETH',
          savings: '1.1 ETH',
          rarity: 'Epic',
          rarityScore: 189.3,
          traits: [
            { trait_type: 'Background', value: 'Purple', rarity: 8.9 },
            { trait_type: 'Body', value: 'Chubby', rarity: 15.3 },
            { trait_type: 'Hat', value: 'Top Hat', rarity: 2.1 }
          ]
        },
        {
          id: 7834,
          image: 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=300&h=300&fit=crop',
          price: '1.5 ETH',
          floorPrice: '2.8 ETH',
          savings: '1.3 ETH',
          rarity: 'Rare',
          rarityScore: 298.7,
          traits: [
            { trait_type: 'Skin', value: 'Pink', rarity: 6.4 },
            { trait_type: 'Face', value: 'Winking', rarity: 4.8 },
            { trait_type: 'Background', value: 'Yellow', rarity: 11.2 }
          ]
        }
      ];
      
      setResults(mockResults);
      setIsSearching(false);
    }, 2000);
  };

  const clearAll = () => {
    setSelectedTraits({});
    setPriceRange({ min: '', max: '' });
    setRarityThreshold('');
    setResults([]);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-deep-ocean/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-card rounded-2xl border border-border max-w-6xl w-full max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-coral-warmth to-aurora-gold rounded-full flex items-center justify-center">
              <Icon name="Target" size={20} className="text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-foreground">Trait Sniper</h2>
              <p className="text-sm text-muted-foreground">Find undervalued penguins with rare trait combinations</p>
            </div>
          </div>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <Icon name="X" size={20} />
          </Button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Search Panel */}
          <div className="w-1/3 border-r border-border p-6 overflow-y-auto">
            <div className="space-y-6">
              {/* Price Range */}
              <div>
                <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="DollarSign" size={16} />
                  <span>Price Range (ETH)</span>
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  <Input
                    type="number"
                    placeholder="Min"
                    value={priceRange?.min}
                    onChange={(e) => setPriceRange({ ...priceRange, min: e?.target?.value })}
                  />
                  <Input
                    type="number"
                    placeholder="Max"
                    value={priceRange?.max}
                    onChange={(e) => setPriceRange({ ...priceRange, max: e?.target?.value })}
                  />
                </div>
              </div>

              {/* Rarity Threshold */}
              <div>
                <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                  <Icon name="Star" size={16} />
                  <span>Min Rarity Score</span>
                </h3>
                <Input
                  type="number"
                  placeholder="e.g., 200"
                  value={rarityThreshold}
                  onChange={(e) => setRarityThreshold(e?.target?.value)}
                />
              </div>

              {/* Trait Selection */}
              {Object.entries(traitOptions)?.map(([category, traits]) => (
                <div key={category}>
                  <h3 className="font-semibold text-foreground mb-3 flex items-center space-x-2">
                    <Icon name="Tag" size={16} />
                    <span>{category}</span>
                  </h3>
                  <div className="space-y-2 max-h-32 overflow-y-auto">
                    {traits?.map((trait) => (
                      <Checkbox
                        key={trait}
                        label={trait}
                        checked={selectedTraits?.[category]?.[trait] || false}
                        onChange={(e) => handleTraitChange(category, trait, e?.target?.checked)}
                      />
                    ))}
                  </div>
                </div>
              ))}

              {/* Action Buttons */}
              <div className="space-y-2 pt-4 border-t border-border">
                <Button
                  variant="default"
                  fullWidth
                  onClick={handleSearch}
                  loading={isSearching}
                  iconName="Search"
                  iconPosition="left"
                  className="bg-gradient-to-r from-coral-warmth to-aurora-gold"
                >
                  {isSearching ? 'Sniping...' : 'Find Deals'}
                </Button>
                <Button variant="outline" fullWidth onClick={clearAll}>
                  Clear All
                </Button>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="flex-1 p-6 overflow-y-auto">
            {results?.length === 0 && !isSearching ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                  <Icon name="Search" size={32} className="text-muted-foreground" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Ready to Snipe</h3>
                <p className="text-muted-foreground max-w-md">
                  Set your criteria and click "Find Deals" to discover undervalued penguins with rare trait combinations.
                </p>
              </div>
            ) : isSearching ? (
              <div className="flex flex-col items-center justify-center h-full text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-coral-warmth to-aurora-gold rounded-full flex items-center justify-center mb-4 animate-pulse">
                  <Icon name="Target" size={24} className="text-white" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">Sniping in Progress...</h3>
                <p className="text-muted-foreground">
                  Analyzing 8,888 penguins for the best deals
                </p>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-foreground">
                    Found {results?.length} Undervalued Penguins
                  </h3>
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                    <Icon name="TrendingDown" size={16} className="text-penguin-belly" />
                    <span>Sorted by potential savings</span>
                  </div>
                </div>

                <div className="space-y-4">
                  {results?.map((penguin) => (
                    <div key={penguin?.id} className="bg-muted/30 rounded-xl p-4 border border-border hover:border-primary/20 transition-colors">
                      <div className="flex items-center space-x-4">
                        <div className="w-20 h-20 rounded-lg overflow-hidden bg-gradient-to-br from-arctic-blue to-ice-sheet">
                          <img
                            src={penguin?.image}
                            alt={`Pudgy Penguin #${penguin?.id}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-foreground">
                              Pudgy Penguin #{penguin?.id}
                            </h4>
                            <div className="flex items-center space-x-2">
                              <span className="px-2 py-1 bg-penguin-belly/10 text-penguin-belly text-xs rounded-full font-medium">
                                Save {penguin?.savings}
                              </span>
                              <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full font-medium">
                                {penguin?.rarity}
                              </span>
                            </div>
                          </div>

                          <div className="flex items-center justify-between mb-3">
                            <div className="flex items-center space-x-4">
                              <div>
                                <p className="text-sm text-muted-foreground">Current Price</p>
                                <p className="font-bold text-foreground">{penguin?.price}</p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Floor Price</p>
                                <p className="font-medium text-muted-foreground line-through">
                                  {penguin?.floorPrice}
                                </p>
                              </div>
                              <div>
                                <p className="text-sm text-muted-foreground">Rarity Score</p>
                                <p className="font-medium text-foreground">{penguin?.rarityScore}</p>
                              </div>
                            </div>
                            <Button variant="default" size="sm">
                              Buy Now
                            </Button>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            {penguin?.traits?.map((trait, index) => (
                              <span
                                key={index}
                                className="px-2 py-1 bg-background/80 text-xs rounded-full text-foreground border border-border"
                              >
                                {trait?.trait_type}: {trait?.value} ({trait?.rarity}%)
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TraitSniper;