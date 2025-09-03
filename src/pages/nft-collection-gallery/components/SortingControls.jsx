import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const SortingControls = ({ sortBy, sortOrder, onSortChange, viewMode, onViewModeChange }) => {
  const sortOptions = [
    { value: 'price', label: 'Price', icon: 'DollarSign' },
    { value: 'rarity', label: 'Rarity', icon: 'Star' },
    { value: 'recent', label: 'Recently Listed', icon: 'Clock' },
    { value: 'favorites', label: 'Most Favorited', icon: 'Heart' },
    { value: 'id', label: 'Token ID', icon: 'Hash' }
  ];

  const viewModes = [
    { value: 'grid', icon: 'Grid3X3', label: 'Grid View' },
    { value: 'list', icon: 'List', label: 'List View' }
  ];

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 bg-card border border-border rounded-xl">
      {/* Sort Controls */}
      <div className="flex items-center space-x-2">
        <Icon name="ArrowUpDown" size={20} className="text-muted-foreground" />
        <span className="text-sm font-medium text-foreground">Sort by:</span>
        
        <div className="flex items-center space-x-1">
          {sortOptions?.map((option) => (
            <Button
              key={option?.value}
              variant={sortBy === option?.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onSortChange(option?.value, sortBy === option?.value ? (sortOrder === 'asc' ? 'desc' : 'asc') : 'desc')}
              iconName={option?.icon}
              iconPosition="left"
              className="text-xs"
            >
              {option?.label}
              {sortBy === option?.value && (
                <Icon 
                  name={sortOrder === 'asc' ? 'ChevronUp' : 'ChevronDown'} 
                  size={14} 
                  className="ml-1"
                />
              )}
            </Button>
          ))}
        </div>
      </div>
      {/* View Mode Controls */}
      <div className="flex items-center space-x-2">
        <span className="text-sm font-medium text-foreground">View:</span>
        <div className="flex items-center bg-muted rounded-lg p-1">
          {viewModes?.map((mode) => (
            <Button
              key={mode?.value}
              variant={viewMode === mode?.value ? 'default' : 'ghost'}
              size="sm"
              onClick={() => onViewModeChange(mode?.value)}
              className="px-3 py-1.5"
            >
              <Icon name={mode?.icon} size={16} />
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SortingControls;