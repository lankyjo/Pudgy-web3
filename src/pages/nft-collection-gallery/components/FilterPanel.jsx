import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import { Checkbox } from '../../../components/ui/Checkbox';

const FilterPanel = ({ filters, onFiltersChange, onClearFilters, isOpen, onToggle }) => {
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [searchTerm, setSearchTerm] = useState('');

  const traitCategories = [
    {
      name: 'Background',
      options: ['Blue', 'Pink', 'Yellow', 'Green', 'Purple', 'Orange', 'Red', 'Gray']
    },
    {
      name: 'Body',
      options: ['Normal', 'Chubby', 'Skinny', 'Tall', 'Short', 'Muscular']
    },
    {
      name: 'Face',
      options: ['Normal', 'Cute', 'Cool', 'Winking', 'Surprised', 'Happy', 'Sleepy']
    },
    {
      name: 'Hat',
      options: ['None', 'Beanie', 'Cap', 'Crown', 'Headband', 'Helmet', 'Top Hat']
    },
    {
      name: 'Skin',
      options: ['Normal', 'Light Blue', 'Dark Blue', 'Pink', 'Yellow', 'Green']
    }
  ];

  const rarityOptions = ['Common', 'Uncommon', 'Rare', 'Epic', 'Legendary'];

  const handleTraitChange = (category, option, checked) => {
    const currentTraits = filters?.traits || {};
    const categoryTraits = currentTraits?.[category] || [];
    
    let updatedTraits;
    if (checked) {
      updatedTraits = [...categoryTraits, option];
    } else {
      updatedTraits = categoryTraits?.filter(trait => trait !== option);
    }

    onFiltersChange({
      ...filters,
      traits: {
        ...currentTraits,
        [category]: updatedTraits
      }
    });
  };

  const handleRarityChange = (rarity, checked) => {
    const currentRarities = filters?.rarity || [];
    let updatedRarities;
    
    if (checked) {
      updatedRarities = [...currentRarities, rarity];
    } else {
      updatedRarities = currentRarities?.filter(r => r !== rarity);
    }

    onFiltersChange({
      ...filters,
      rarity: updatedRarities
    });
  };

  const handlePriceRangeChange = () => {
    onFiltersChange({
      ...filters,
      priceRange: {
        min: priceRange?.min ? parseFloat(priceRange?.min) : null,
        max: priceRange?.max ? parseFloat(priceRange?.max) : null
      }
    });
  };

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchTerm(value);
    onFiltersChange({
      ...filters,
      search: value
    });
  };

  const getActiveFiltersCount = () => {
    let count = 0;
    if (filters?.traits) {
      Object.values(filters?.traits)?.forEach(traits => {
        count += traits?.length;
      });
    }
    if (filters?.rarity) count += filters?.rarity?.length;
    if (filters?.priceRange && (filters?.priceRange?.min || filters?.priceRange?.max)) count += 1;
    if (filters?.search) count += 1;
    return count;
  };

  return (
    <>
      {/* Mobile Filter Toggle */}
      <div className="lg:hidden mb-4">
        <Button
          variant="outline"
          onClick={onToggle}
          iconName="Filter"
          iconPosition="left"
          className="w-full justify-center"
        >
          Filters {getActiveFiltersCount() > 0 && `(${getActiveFiltersCount()})`}
        </Button>
      </div>
      {/* Filter Panel */}
      <div className={`${isOpen ? 'block' : 'hidden'} lg:block bg-card border border-border rounded-xl p-6 space-y-6`}>
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-foreground flex items-center space-x-2">
            <Icon name="Filter" size={20} />
            <span>Filters</span>
          </h3>
          {getActiveFiltersCount() > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClearFilters}
              className="text-coral-warmth hover:text-coral-warmth/80"
            >
              Clear All
            </Button>
          )}
        </div>

        {/* Search */}
        <div>
          <Input
            type="search"
            placeholder="Search by ID or traits..."
            value={searchTerm}
            onChange={handleSearchChange}
            className="w-full"
          />
        </div>

        {/* Price Range */}
        <div>
          <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="DollarSign" size={16} />
            <span>Price Range (ETH)</span>
          </h4>
          <div className="grid grid-cols-2 gap-2 mb-2">
            <Input
              type="number"
              placeholder="Min"
              value={priceRange?.min}
              onChange={(e) => setPriceRange({ ...priceRange, min: e?.target?.value })}
              onBlur={handlePriceRangeChange}
            />
            <Input
              type="number"
              placeholder="Max"
              value={priceRange?.max}
              onChange={(e) => setPriceRange({ ...priceRange, max: e?.target?.value })}
              onBlur={handlePriceRangeChange}
            />
          </div>
        </div>

        {/* Rarity */}
        <div>
          <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
            <Icon name="Star" size={16} />
            <span>Rarity</span>
          </h4>
          <div className="space-y-2">
            {rarityOptions?.map((rarity) => (
              <Checkbox
                key={rarity}
                label={rarity}
                checked={filters?.rarity?.includes(rarity) || false}
                onChange={(e) => handleRarityChange(rarity, e?.target?.checked)}
              />
            ))}
          </div>
        </div>

        {/* Traits */}
        {traitCategories?.map((category) => (
          <div key={category?.name}>
            <h4 className="font-medium text-foreground mb-3 flex items-center space-x-2">
              <Icon name="Tag" size={16} />
              <span>{category?.name}</span>
            </h4>
            <div className="space-y-2 max-h-40 overflow-y-auto">
              {category?.options?.map((option) => (
                <Checkbox
                  key={option}
                  label={option}
                  checked={filters?.traits?.[category?.name]?.includes(option) || false}
                  onChange={(e) => handleTraitChange(category?.name, option, e?.target?.checked)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default FilterPanel;