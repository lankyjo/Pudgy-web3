import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';

const ProductFilters = ({ 
  onFilterChange, 
  onSortChange, 
  onSearchChange,
  totalProducts,
  isLoading 
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [priceRange, setPriceRange] = useState([0, 200]);
  const [selectedFilters, setSelectedFilters] = useState({
    inStock: false,
    onSale: false,
    nftExclusive: false,
    newArrivals: false
  });

  const sortOptions = [
    { value: 'featured', label: 'Featured' },
    { value: 'newest', label: 'Newest First' },
    { value: 'price-low', label: 'Price: Low to High' },
    { value: 'price-high', label: 'Price: High to Low' },
    { value: 'rating', label: 'Highest Rated' },
    { value: 'popular', label: 'Most Popular' }
  ];

  const handleSearchChange = (e) => {
    const value = e?.target?.value;
    setSearchTerm(value);
    onSearchChange?.(value);
  };

  const handleFilterToggle = (filterKey) => {
    const newFilters = {
      ...selectedFilters,
      [filterKey]: !selectedFilters?.[filterKey]
    };
    setSelectedFilters(newFilters);
    onFilterChange?.(newFilters);
  };

  const handlePriceRangeChange = (newRange) => {
    setPriceRange(newRange);
    onFilterChange?.({ ...selectedFilters, priceRange: newRange });
  };

  const clearAllFilters = () => {
    setSearchTerm('');
    setPriceRange([0, 200]);
    setSelectedFilters({
      inStock: false,
      onSale: false,
      nftExclusive: false,
      newArrivals: false
    });
    onSearchChange?.('');
    onFilterChange?.({
      inStock: false,
      onSale: false,
      nftExclusive: false,
      newArrivals: false,
      priceRange: [0, 200]
    });
  };

  const activeFiltersCount = Object.values(selectedFilters)?.filter(Boolean)?.length;

  return (
    <div className="bg-card rounded-xl border border-border p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-foreground flex items-center gap-2">
          <Icon name="SlidersHorizontal" size={18} className="text-primary" />
          Filters
          {activeFiltersCount > 0 && (
            <span className="bg-primary text-primary-foreground text-xs px-2 py-1 rounded-full">
              {activeFiltersCount}
            </span>
          )}
        </h3>
        {activeFiltersCount > 0 && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearAllFilters}
            className="text-coral-warmth hover:text-coral-warmth hover:bg-coral-warmth/10"
          >
            Clear All
          </Button>
        )}
      </div>
      {/* Search */}
      <div>
        <Input
          type="search"
          placeholder="Search products..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="w-full"
        />
      </div>
      {/* Sort */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-2">
          Sort By
        </label>
        <Select
          options={sortOptions}
          placeholder="Select sorting option"
          onChange={(value) => onSortChange?.(value)}
        />
      </div>
      {/* Quick Filters */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">
          Quick Filters
        </label>
        <div className="space-y-2">
          {[
            { key: 'inStock', label: 'In Stock Only', icon: 'Package' },
            { key: 'onSale', label: 'On Sale', icon: 'Tag' },
            { key: 'nftExclusive', label: 'NFT Exclusive', icon: 'Crown' },
            { key: 'newArrivals', label: 'New Arrivals', icon: 'Sparkles' }
          ]?.map((filter) => (
            <button
              key={filter?.key}
              onClick={() => handleFilterToggle(filter?.key)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg text-left transition-all duration-200 ${
                selectedFilters?.[filter?.key]
                  ? 'bg-primary/10 text-primary border border-primary/20' :'hover:bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon
                name={filter?.icon}
                size={16}
                className={selectedFilters?.[filter?.key] ? 'text-primary' : 'text-muted-foreground'}
              />
              <span className="font-medium">{filter?.label}</span>
              {selectedFilters?.[filter?.key] && (
                <Icon name="Check" size={14} className="text-primary ml-auto" />
              )}
            </button>
          ))}
        </div>
      </div>
      {/* Price Range */}
      <div>
        <label className="block text-sm font-medium text-foreground mb-3">
          Price Range
        </label>
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>${priceRange?.[0]}</span>
            <div className="flex-1 h-2 bg-muted rounded-full relative">
              <div 
                className="h-full bg-primary rounded-full"
                style={{ 
                  width: `${((priceRange?.[1] - priceRange?.[0]) / 200) * 100}%`,
                  marginLeft: `${(priceRange?.[0] / 200) * 100}%`
                }}
              />
            </div>
            <span>${priceRange?.[1]}</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              placeholder="Min"
              value={priceRange?.[0]}
              onChange={(e) => handlePriceRangeChange([parseInt(e?.target?.value) || 0, priceRange?.[1]])}
              className="text-sm"
            />
            <Input
              type="number"
              placeholder="Max"
              value={priceRange?.[1]}
              onChange={(e) => handlePriceRangeChange([priceRange?.[0], parseInt(e?.target?.value) || 200])}
              className="text-sm"
            />
          </div>
        </div>
      </div>
      {/* Results Count */}
      <div className="pt-4 border-t border-border">
        <div className="flex items-center justify-between text-sm">
          <span className="text-muted-foreground">
            {isLoading ? 'Loading...' : `${totalProducts} products found`}
          </span>
          <div className="flex items-center gap-1 text-penguin-belly">
            <Icon name="Filter" size={12} />
            <span>Filtered</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;