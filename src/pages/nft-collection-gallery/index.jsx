import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';
import NFTCard from './components/NFTCard';
import FilterPanel from './components/FilterPanel';
import SortingControls from './components/SortingControls';
import PersonalityQuiz from './components/PersonalityQuiz';
import PenguinDetailModal from './components/PenguinDetailModal';
import TraitSniper from './components/TraitSniper';

const NFTCollectionGallery = () => {
  const [penguins, setPenguins] = useState([]);
  const [filteredPenguins, setFilteredPenguins] = useState([]);
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('recent');
  const [sortOrder, setSortOrder] = useState('desc');
  const [viewMode, setViewMode] = useState('grid');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [selectedPenguin, setSelectedPenguin] = useState(null);
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false);
  const [isSniperOpen, setIsSniperOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage] = useState(24);

  // Mock penguin data
  const mockPenguins = [
    {
      id: 1234,
      image: 'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=400&h=400&fit=crop',
      price: '2.5',
      lastSale: '2.2',
      rarity: 'Rare',
      rarityScore: 245.6,
      rarityRank: 1234,
      owner: '0x1234...5678',
      favorites: 42,
      views: 1250,
      timeAgo: '2h ago',
      isFavorited: false,
      traits: [
        { trait_type: 'Background', value: 'Blue', rarity: 12.5 },
        { trait_type: 'Body', value: 'Normal', rarity: 45.2 },
        { trait_type: 'Face', value: 'Cool', rarity: 8.7 },
        { trait_type: 'Hat', value: 'Beanie', rarity: 15.3 },
        { trait_type: 'Skin', value: 'Normal', rarity: 60.1 }
      ]
    },
    {
      id: 5678,
      image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?w=400&h=400&fit=crop',
      price: '3.8',
      lastSale: '3.5',
      rarity: 'Epic',
      rarityScore: 189.3,
      rarityRank: 567,
      owner: '0x9876...5432',
      favorites: 89,
      views: 2100,
      timeAgo: '1h ago',
      isFavorited: true,
      traits: [
        { trait_type: 'Background', value: 'Purple', rarity: 8.9 },
        { trait_type: 'Body', value: 'Chubby', rarity: 25.4 },
        { trait_type: 'Face', value: 'Winking', rarity: 4.8 },
        { trait_type: 'Hat', value: 'Crown', rarity: 3.2 },
        { trait_type: 'Skin', value: 'Light Blue', rarity: 18.7 }
      ]
    },
    {
      id: 9012,
      image: 'https://images.unsplash.com/photo-1574144611937-0df059b5ef3e?w=400&h=400&fit=crop',
      price: '1.8',
      lastSale: '1.5',
      rarity: 'Uncommon',
      rarityScore: 298.7,
      rarityRank: 2341,
      owner: '0x5555...6666',
      favorites: 23,
      views: 890,
      timeAgo: '4h ago',
      isFavorited: false,
      traits: [
        { trait_type: 'Background', value: 'Yellow', rarity: 11.2 },
        { trait_type: 'Body', value: 'Skinny', rarity: 19.8 },
        { trait_type: 'Face', value: 'Happy', rarity: 22.1 },
        { trait_type: 'Hat', value: 'None', rarity: 35.6 },
        { trait_type: 'Skin', value: 'Pink', rarity: 6.4 }
      ]
    },
    {
      id: 3456,
      image: 'https://images.unsplash.com/photo-1605379399642-870262d3d051?w=400&h=400&fit=crop',
      price: '7.2',
      lastSale: '6.8',
      rarity: 'Legendary',
      rarityScore: 98.4,
      rarityRank: 45,
      owner: '0x7777...8888',
      favorites: 156,
      views: 4200,
      timeAgo: '30m ago',
      isFavorited: false,
      traits: [
        { trait_type: 'Background', value: 'Rainbow', rarity: 1.2 },
        { trait_type: 'Body', value: 'Muscular', rarity: 3.8 },
        { trait_type: 'Face', value: 'Laser Eyes', rarity: 0.8 },
        { trait_type: 'Hat', value: 'Diamond Crown', rarity: 0.5 },
        { trait_type: 'Skin', value: 'Golden', rarity: 2.1 }
      ]
    },
    {
      id: 7890,
      image: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=400&h=400&fit=crop',
      price: '2.1',
      lastSale: '1.9',
      rarity: 'Rare',
      rarityScore: 234.5,
      rarityRank: 1456,
      owner: '0x2222...3333',
      favorites: 67,
      views: 1560,
      timeAgo: '6h ago',
      isFavorited: true,
      traits: [
        { trait_type: 'Background', value: 'Green', rarity: 9.7 },
        { trait_type: 'Body', value: 'Tall', rarity: 12.3 },
        { trait_type: 'Face', value: 'Surprised', rarity: 7.9 },
        { trait_type: 'Hat', value: 'Top Hat', rarity: 2.1 },
        { trait_type: 'Skin', value: 'Dark Blue', rarity: 14.6 }
      ]
    },
    {
      id: 2468,
      image: 'https://images.unsplash.com/photo-1577985051167-0d49eec21977?w=400&h=400&fit=crop',
      price: '1.2',
      lastSale: '1.0',
      rarity: 'Common',
      rarityScore: 456.8,
      rarityRank: 4567,
      owner: '0x4444...5555',
      favorites: 12,
      views: 450,
      timeAgo: '12h ago',
      isFavorited: false,
      traits: [
        { trait_type: 'Background', value: 'Gray', rarity: 18.9 },
        { trait_type: 'Body', value: 'Normal', rarity: 45.2 },
        { trait_type: 'Face', value: 'Normal', rarity: 38.7 },
        { trait_type: 'Hat', value: 'Cap', rarity: 28.4 },
        { trait_type: 'Skin', value: 'Normal', rarity: 60.1 }
      ]
    }
  ];

  useEffect(() => {
    // Simulate loading penguins
    setPenguins(mockPenguins);
    setFilteredPenguins(mockPenguins);
  }, []);

  useEffect(() => {
    applyFiltersAndSort();
  }, [filters, sortBy, sortOrder, penguins]);

  const applyFiltersAndSort = () => {
    let filtered = [...penguins];

    // Apply search filter
    if (filters?.search) {
      filtered = filtered?.filter(penguin => 
        penguin?.id?.toString()?.includes(filters?.search) ||
        penguin?.traits?.some(trait => 
          trait?.trait_type?.toLowerCase()?.includes(filters?.search?.toLowerCase()) ||
          trait?.value?.toLowerCase()?.includes(filters?.search?.toLowerCase())
        )
      );
    }

    // Apply price range filter
    if (filters?.priceRange) {
      if (filters?.priceRange?.min) {
        filtered = filtered?.filter(penguin => parseFloat(penguin?.price) >= filters?.priceRange?.min);
      }
      if (filters?.priceRange?.max) {
        filtered = filtered?.filter(penguin => parseFloat(penguin?.price) <= filters?.priceRange?.max);
      }
    }

    // Apply rarity filter
    if (filters?.rarity && filters?.rarity?.length > 0) {
      filtered = filtered?.filter(penguin => filters?.rarity?.includes(penguin?.rarity));
    }

    // Apply trait filters
    if (filters?.traits) {
      Object.entries(filters?.traits)?.forEach(([category, selectedTraits]) => {
        if (selectedTraits?.length > 0) {
          filtered = filtered?.filter(penguin =>
            penguin?.traits?.some(trait =>
              trait?.trait_type === category && selectedTraits?.includes(trait?.value)
            )
          );
        }
      });
    }

    // Apply sorting
    filtered?.sort((a, b) => {
      let aValue, bValue;
      
      switch (sortBy) {
        case 'price':
          aValue = parseFloat(a?.price);
          bValue = parseFloat(b?.price);
          break;
        case 'rarity':
          aValue = a?.rarityScore;
          bValue = b?.rarityScore;
          break;
        case 'favorites':
          aValue = a?.favorites;
          bValue = b?.favorites;
          break;
        case 'id':
          aValue = a?.id;
          bValue = b?.id;
          break;
        default: // recent
          aValue = new Date(a.timeAgo);
          bValue = new Date(b.timeAgo);
      }

      if (sortOrder === 'asc') {
        return aValue - bValue;
      } else {
        return bValue - aValue;
      }
    });

    setFilteredPenguins(filtered);
    setCurrentPage(1);
  };

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({});
  };

  const handleSortChange = (newSortBy, newSortOrder) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
  };

  const handleViewModeChange = (newViewMode) => {
    setViewMode(newViewMode);
  };

  const handleFavorite = (penguinId, isFavorited) => {
    setPenguins(prev => prev?.map(penguin =>
      penguin?.id === penguinId
        ? { ...penguin, isFavorited, favorites: penguin?.favorites + (isFavorited ? 1 : -1) }
        : penguin
    ));
  };

  const handleShare = (penguin) => {
    const tweetText = `Check out this amazing Pudgy Penguin #${penguin?.id}! 🐧\n\nRarity: ${penguin?.rarity}\nPrice: ${penguin?.price} ETH\nRarity Score: ${penguin?.rarityScore}\n\nJoin the colony! #PudgyPenguins #NFT`;
    const tweetUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(tweetText)}`;
    window.open(tweetUrl, '_blank');
  };

  const handleViewDetails = (penguin) => {
    setSelectedPenguin(penguin);
    setIsDetailModalOpen(true);
  };

  const handleQuizComplete = (matchedPenguin, traits) => {
    // Find the actual penguin or show recommendation
    const actualPenguin = penguins?.find(p => p?.id === matchedPenguin?.id) || penguins?.[0];
    setSelectedPenguin(actualPenguin);
    setIsDetailModalOpen(true);
  };

  // Pagination
  const totalPages = Math.ceil(filteredPenguins?.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentPenguins = filteredPenguins?.slice(startIndex, endIndex);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <Helmet>
        <title>NFT Collection Gallery - Pudgy Penguins Hub</title>
        <meta name="description" content="Explore all 8,888 Pudgy Penguins with advanced filtering, rarity rankings, and trait analysis. Find your perfect penguin match!" />
        <meta name="keywords" content="Pudgy Penguins, NFT, collection, gallery, traits, rarity, ethereum" />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Header />
        
        <main className="pt-16">
          {/* Hero Section */}
          <section className="bg-gradient-to-br from-arctic-blue via-ice-sheet to-background py-16">
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center space-x-4 mb-6">
                  <div className="w-16 h-16 bg-gradient-to-br from-primary to-coral-warmth rounded-full flex items-center justify-center penguin-waddle">
                    <Icon name="Image" size={32} className="text-white" />
                  </div>
                  <h1 className="text-4xl lg:text-6xl font-bold text-foreground font-accent">
                    Penguin Gallery
                  </h1>
                </div>
                <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
                  Discover all 8,888 unique Pudgy Penguins with advanced filtering, rarity analysis, and personality matching. 
                  Find your perfect penguin companion in the colony!
                </p>
                
                {/* Quick Actions */}
                <div className="flex flex-wrap items-center justify-center gap-4">
                  <Button
                    variant="default"
                    size="lg"
                    onClick={() => setIsQuizOpen(true)}
                    iconName="Heart"
                    iconPosition="left"
                    className="bg-gradient-to-r from-coral-warmth to-aurora-gold hover:from-coral-warmth/90 hover:to-aurora-gold/90"
                  >
                    Take Personality Quiz
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={() => setIsSniperOpen(true)}
                    iconName="Target"
                    iconPosition="left"
                  >
                    Trait Sniper
                  </Button>
                  <Button
                    variant="ghost"
                    size="lg"
                    iconName="Shuffle"
                    iconPosition="left"
                  >
                    Random Penguin
                  </Button>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
                <div className="text-center p-4 bg-card/50 backdrop-blur-sm rounded-xl border border-border">
                  <div className="text-2xl font-bold text-foreground">8,888</div>
                  <div className="text-sm text-muted-foreground">Total Penguins</div>
                </div>
                <div className="text-center p-4 bg-card/50 backdrop-blur-sm rounded-xl border border-border">
                  <div className="text-2xl font-bold text-foreground">2.5 ETH</div>
                  <div className="text-sm text-muted-foreground">Floor Price</div>
                </div>
                <div className="text-center p-4 bg-card/50 backdrop-blur-sm rounded-xl border border-border">
                  <div className="text-2xl font-bold text-foreground">22.1K</div>
                  <div className="text-sm text-muted-foreground">Total Volume</div>
                </div>
                <div className="text-center p-4 bg-card/50 backdrop-blur-sm rounded-xl border border-border">
                  <div className="text-2xl font-bold text-foreground">4.2K</div>
                  <div className="text-sm text-muted-foreground">Owners</div>
                </div>
              </div>
            </div>
          </section>

          {/* Gallery Section */}
          <section className="py-12">
            <div className="max-w-7xl mx-auto px-4 lg:px-6">
              <div className="flex flex-col lg:flex-row gap-8">
                {/* Filters Sidebar */}
                <div className="lg:w-80 flex-shrink-0">
                  <FilterPanel
                    filters={filters}
                    onFiltersChange={handleFiltersChange}
                    onClearFilters={handleClearFilters}
                    isOpen={isFilterOpen}
                    onToggle={() => setIsFilterOpen(!isFilterOpen)}
                  />
                </div>

                {/* Main Content */}
                <div className="flex-1">
                  {/* Controls */}
                  <div className="mb-6">
                    <SortingControls
                      sortBy={sortBy}
                      sortOrder={sortOrder}
                      onSortChange={handleSortChange}
                      viewMode={viewMode}
                      onViewModeChange={handleViewModeChange}
                    />
                  </div>

                  {/* Results Info */}
                  <div className="flex items-center justify-between mb-6">
                    <p className="text-muted-foreground">
                      Showing {startIndex + 1}-{Math.min(endIndex, filteredPenguins?.length)} of {filteredPenguins?.length} penguins
                    </p>
                    <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Icon name="Clock" size={16} />
                      <span>Updated 2 minutes ago</span>
                    </div>
                  </div>

                  {/* Gallery Grid */}
                  {currentPenguins?.length > 0 ? (
                    <div className={`grid gap-6 mb-8 ${
                      viewMode === 'grid' ?'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' :'grid-cols-1'
                    }`}>
                      {currentPenguins?.map((penguin) => (
                        <NFTCard
                          key={penguin?.id}
                          penguin={penguin}
                          onFavorite={handleFavorite}
                          onShare={handleShare}
                          onViewDetails={handleViewDetails}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-16">
                      <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Icon name="Search" size={32} className="text-muted-foreground" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2">No Penguins Found</h3>
                      <p className="text-muted-foreground mb-4">
                        Try adjusting your filters or search terms
                      </p>
                      <Button variant="outline" onClick={handleClearFilters}>
                        Clear All Filters
                      </Button>
                    </div>
                  )}

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex items-center justify-center space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        iconName="ChevronLeft"
                      />
                      
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }
                        
                        return (
                          <Button
                            key={pageNum}
                            variant={currentPage === pageNum ? 'default' : 'outline'}
                            size="sm"
                            onClick={() => handlePageChange(pageNum)}
                            className="w-10"
                          >
                            {pageNum}
                          </Button>
                        );
                      })}
                      
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        iconName="ChevronRight"
                      />
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </main>

        {/* Modals */}
        <PersonalityQuiz
          isOpen={isQuizOpen}
          onClose={() => setIsQuizOpen(false)}
          onComplete={handleQuizComplete}
        />

        <PenguinDetailModal
          penguin={selectedPenguin}
          isOpen={isDetailModalOpen}
          onClose={() => setIsDetailModalOpen(false)}
          onFavorite={handleFavorite}
          onShare={handleShare}
        />

        <TraitSniper
          isOpen={isSniperOpen}
          onClose={() => setIsSniperOpen(false)}
          onSearch={(criteria) => console.log('Search criteria:', criteria)}
        />
      </div>
    </>
  );
};

export default NFTCollectionGallery;