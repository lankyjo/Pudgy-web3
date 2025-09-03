import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import Icon from '../../components/AppIcon';
import Button from '../../components/ui/Button';

// Component imports
import StoreHeader from './components/StoreHeader';
import CategoryFilter from './components/CategoryFilter';
import ProductFilters from './components/ProductFilters';
import FeaturedProducts from './components/FeaturedProducts';
import ProductCard from './components/ProductCard';
import ShoppingCart from './components/ShoppingCart';

const MerchandiseStore = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [cartItems, setCartItems] = useState([]);
  const [wishlistItems, setWishlistItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [filters, setFilters] = useState({
    inStock: false,
    onSale: false,
    nftExclusive: false,
    newArrivals: false,
    priceRange: [0, 200]
  });
  const [isLoading, setIsLoading] = useState(false);

  // Mock data
  const categories = [
    { id: 'all', name: 'All Products', icon: 'Grid3X3', count: 156 },
    { id: 'apparel', name: 'Apparel', icon: 'Shirt', count: 45 },
    { id: 'accessories', name: 'Accessories', icon: 'Watch', count: 32 },
    { id: 'collectibles', name: 'Collectibles', icon: 'Trophy', count: 28 },
    { id: 'home', name: 'Home & Living', icon: 'Home', count: 21 },
    { id: 'tech', name: 'Tech Accessories', icon: 'Smartphone', count: 18 },
    { id: 'limited', name: 'Limited Edition', icon: 'Star', count: 12 }
  ];

  const featuredProducts = [
    {
      id: 'featured-1',
      name: 'Pudgy Penguin Hoodie - Arctic Blue',
      description: 'Premium cotton hoodie featuring the iconic Pudgy Penguin design with embroidered details and community-exclusive colorway.',
      price: 89.99,
      originalPrice: 109.99,
      image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=500&h=500&fit=crop',
      rating: 4.8,
      likes: 1247,
      reviews: 89,
      shares: 156,
      isExclusive: true,
      isLimited: true,
      tokenDiscount: 10,
      stock: 23
    },
    {
      id: 'featured-2',
      name: 'Penguin Colony Plushie Set',
      description: 'Collectible set of 5 mini penguin plushies representing different personality traits from the Pudgy Penguin universe.',
      price: 149.99,
      originalPrice: 179.99,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&h=500&fit=crop',
      rating: 4.9,
      likes: 2156,
      reviews: 234,
      shares: 445,
      isExclusive: false,
      isLimited: true,
      tokenDiscount: 15,
      stock: 8
    },
    {
      id: 'featured-3',
      name: 'NFT Holder Exclusive Cap',
      description: 'Limited edition snapback cap exclusively available to verified NFT holders. Features holographic penguin logo and unique serial number.',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=500&h=500&fit=crop',
      rating: 4.7,
      likes: 892,
      reviews: 67,
      shares: 123,
      isExclusive: true,
      isLimited: false,
      tokenDiscount: 20,
      stock: 45
    }
  ];

  const allProducts = [
    {
      id: 'prod-1',
      name: 'Waddle Walk T-Shirt',
      description: 'Comfortable cotton t-shirt with minimalist penguin silhouette design.',
      price: 29.99,
      originalPrice: 39.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop',
      rating: 4.5,
      category: 'apparel',
      isNew: true,
      tokenDiscount: 10,
      stock: 156,
      variants: [
        { id: 'v1', name: 'Arctic White', color: '#FFFFFF', price: 29.99 },
        { id: 'v2', name: 'Ice Blue', color: '#87CEEB', price: 29.99 },
        { id: 'v3', name: 'Penguin Black', color: '#000000', price: 29.99 }
      ]
    },
    {
      id: 'prod-2',
      name: 'Penguin Enamel Pin Set',
      description: 'Set of 6 collectible enamel pins featuring different penguin expressions and poses.',
      price: 24.99,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      rating: 4.8,
      category: 'accessories',
      isExclusive: false,
      tokenDiscount: 5,
      stock: 89
    },
    {
      id: 'prod-3',
      name: 'Antarctic Adventure Mug',
      description: 'Ceramic mug with color-changing penguin design that appears when hot liquid is added.',
      price: 19.99,
      originalPrice: 24.99,
      image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=400&h=400&fit=crop',
      rating: 4.6,
      category: 'home',
      tokenDiscount: 8,
      stock: 234
    },
    {
      id: 'prod-4',
      name: 'Penguin Phone Case - iPhone',
      description: 'Protective phone case with 3D penguin design and shock-absorbing corners.',
      price: 34.99,
      image: 'https://images.unsplash.com/photo-1556656793-08538906a9f8?w=400&h=400&fit=crop',
      rating: 4.4,
      category: 'tech',
      stock: 67,
      variants: [
        { id: 'iphone14', name: 'iPhone 14', price: 34.99 },
        { id: 'iphone13', name: 'iPhone 13', price: 34.99 },
        { id: 'iphone12', name: 'iPhone 12', price: 32.99 }
      ]
    },
    {
      id: 'prod-5',
      name: 'Collectible Penguin Figurine',
      description: 'Hand-painted resin figurine with moveable parts and display base.',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=400&fit=crop',
      rating: 4.9,
      category: 'collectibles',
      isLimited: true,
      tokenDiscount: 12,
      stock: 23
    },
    {
      id: 'prod-6',
      name: 'Penguin Sticker Pack',
      description: 'Waterproof vinyl stickers perfect for laptops, water bottles, and more.',
      price: 12.99,
      image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop',
      rating: 4.3,
      category: 'accessories',
      stock: 445
    }
  ];

  // Filter and sort products
  const getFilteredProducts = () => {
    let filtered = allProducts;

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered?.filter(product => product?.category === selectedCategory);
    }

    // Search filter
    if (searchTerm) {
      filtered = filtered?.filter(product =>
        product?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        product?.description?.toLowerCase()?.includes(searchTerm?.toLowerCase())
      );
    }

    // Quick filters
    if (filters?.inStock) {
      filtered = filtered?.filter(product => product?.stock > 0);
    }
    if (filters?.onSale) {
      filtered = filtered?.filter(product => product?.originalPrice && product?.originalPrice > product?.price);
    }
    if (filters?.nftExclusive) {
      filtered = filtered?.filter(product => product?.isExclusive);
    }
    if (filters?.newArrivals) {
      filtered = filtered?.filter(product => product?.isNew);
    }

    // Price range filter
    filtered = filtered?.filter(product => 
      product?.price >= filters?.priceRange?.[0] && product?.price <= filters?.priceRange?.[1]
    );

    // Sort products
    switch (sortBy) {
      case 'newest':
        filtered?.sort((a, b) => (b?.isNew ? 1 : 0) - (a?.isNew ? 1 : 0));
        break;
      case 'price-low':
        filtered?.sort((a, b) => a?.price - b?.price);
        break;
      case 'price-high':
        filtered?.sort((a, b) => b?.price - a?.price);
        break;
      case 'rating':
        filtered?.sort((a, b) => (b?.rating || 0) - (a?.rating || 0));
        break;
      case 'popular':
        filtered?.sort((a, b) => (b?.stock || 0) - (a?.stock || 0));
        break;
      default:
        // Featured - keep original order
        break;
    }

    return filtered;
  };

  const filteredProducts = getFilteredProducts();

  // Cart functions
  const addToCart = (product, variant = null) => {
    const cartItem = {
      id: product?.id,
      name: product?.name,
      price: variant?.price || product?.price,
      image: product?.image,
      variant: variant,
      quantity: 1
    };

    const existingItemIndex = cartItems?.findIndex(
      item => item?.id === product?.id && item?.variant?.id === variant?.id
    );

    if (existingItemIndex >= 0) {
      const updatedItems = [...cartItems];
      updatedItems[existingItemIndex].quantity += 1;
      setCartItems(updatedItems);
    } else {
      setCartItems([...cartItems, cartItem]);
    }
  };

  const updateCartQuantity = (productId, variantId, newQuantity) => {
    if (newQuantity === 0) {
      removeFromCart(productId, variantId);
      return;
    }

    const updatedItems = cartItems?.map(item => {
      if (item?.id === productId && item?.variant?.id === variantId) {
        return { ...item, quantity: newQuantity };
      }
      return item;
    });
    setCartItems(updatedItems);
  };

  const removeFromCart = (productId, variantId) => {
    const updatedItems = cartItems?.filter(
      item => !(item?.id === productId && item?.variant?.id === variantId)
    );
    setCartItems(updatedItems);
  };

  const toggleWishlist = (productId, isWishlisted) => {
    if (isWishlisted) {
      setWishlistItems([...wishlistItems, productId]);
    } else {
      setWishlistItems(wishlistItems?.filter(id => id !== productId));
    }
  };

  const handleCheckout = (paymentMethod) => {
    // Mock checkout process
    alert(`Checkout initiated with ${paymentMethod}. This is a demo - no actual payment will be processed.`);
    setIsCartOpen(false);
  };

  const cartItemCount = cartItems?.reduce((total, item) => total + item?.quantity, 0);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-20 pb-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          {/* Store Header */}
          <StoreHeader
            cartItemCount={cartItemCount}
            onCartOpen={() => setIsCartOpen(true)}
            onWishlistOpen={() => setIsWishlistOpen(true)}
            wishlistCount={wishlistItems?.length}
          />

          {/* Featured Products */}
          <div className="mb-12">
            <FeaturedProducts
              featuredProducts={featuredProducts}
              onAddToCart={addToCart}
            />
          </div>

          {/* Main Content */}
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Category Filter */}
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
              />

              {/* Product Filters */}
              <ProductFilters
                onFilterChange={setFilters}
                onSortChange={setSortBy}
                onSearchChange={setSearchTerm}
                totalProducts={filteredProducts?.length}
                isLoading={isLoading}
              />
            </div>

            {/* Products Grid */}
            <div className="lg:col-span-3">
              {/* Results Header */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-6 gap-4">
                <div>
                  <h2 className="text-xl font-bold text-foreground">
                    {selectedCategory === 'all' ? 'All Products' : categories?.find(c => c?.id === selectedCategory)?.name}
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    {filteredProducts?.length} products found
                    {searchTerm && ` for "${searchTerm}"`}
                  </p>
                </div>

                {/* View Toggle */}
                <div className="flex items-center gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    iconName="Grid3X3"
                    className="border-primary text-primary"
                  >
                    Grid
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    iconName="List"
                  >
                    List
                  </Button>
                </div>
              </div>

              {/* Products Grid */}
              {filteredProducts?.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon name="Search" size={24} className="text-muted-foreground" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">No products found</h3>
                  <p className="text-muted-foreground mb-4">
                    Try adjusting your filters or search terms
                  </p>
                  <Button
                    variant="outline"
                    onClick={() => {
                      setSearchTerm('');
                      setSelectedCategory('all');
                      setFilters({
                        inStock: false,
                        onSale: false,
                        nftExclusive: false,
                        newArrivals: false,
                        priceRange: [0, 200]
                      });
                    }}
                  >
                    Clear All Filters
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProducts?.map((product) => (
                    <ProductCard
                      key={product?.id}
                      product={{
                        ...product,
                        isWishlisted: wishlistItems?.includes(product?.id)
                      }}
                      onAddToCart={addToCart}
                      onToggleWishlist={toggleWishlist}
                    />
                  ))}
                </div>
              )}

              {/* Load More */}
              {filteredProducts?.length > 0 && (
                <div className="text-center mt-12">
                  <Button
                    variant="outline"
                    size="lg"
                    iconName="ChevronDown"
                    iconPosition="right"
                    className="penguin-hover"
                  >
                    Load More Products
                  </Button>
                </div>
              )}
            </div>
          </div>

          {/* Newsletter Signup */}
          <div className="mt-16 bg-gradient-to-r from-primary/10 to-coral-warmth/10 rounded-2xl border border-border p-8 text-center">
            <div className="max-w-2xl mx-auto">
              <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="Mail" size={24} className="text-primary-foreground" />
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                Stay Updated on New Drops
              </h3>
              <p className="text-muted-foreground mb-6">
                Be the first to know about exclusive merchandise, limited editions, and special community offers.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-4 py-3 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button
                  variant="default"
                  className="bg-primary hover:bg-primary/90 penguin-waddle"
                >
                  Subscribe
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>
      {/* Shopping Cart */}
      <ShoppingCart
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        onCheckout={handleCheckout}
      />
      {/* Footer */}
      <footer className="bg-deep-ocean text-white py-12">
        <div className="max-w-7xl mx-auto px-4 lg:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-bold mb-4">Customer Service</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>Contact Us</li>
                <li>Shipping Info</li>
                <li>Returns & Exchanges</li>
                <li>Size Guide</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">About</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>Our Story</li>
                <li>Community</li>
                <li>Sustainability</li>
                <li>Careers</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Connect</h4>
              <ul className="space-y-2 text-sm text-white/80">
                <li>Discord</li>
                <li>Twitter</li>
                <li>Instagram</li>
                <li>Newsletter</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Payment Methods</h4>
              <div className="flex flex-wrap gap-2">
                <div className="bg-white/10 px-3 py-1 rounded text-xs">$PENGU</div>
                <div className="bg-white/10 px-3 py-1 rounded text-xs">ETH</div>
                <div className="bg-white/10 px-3 py-1 rounded text-xs">USDC</div>
                <div className="bg-white/10 px-3 py-1 rounded text-xs">Card</div>
              </div>
            </div>
          </div>
          <div className="border-t border-white/20 mt-8 pt-8 text-center text-sm text-white/60">
            <p>&copy; {new Date()?.getFullYear()} Pudgy Penguins Hub. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MerchandiseStore;