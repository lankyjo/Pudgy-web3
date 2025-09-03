import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const StoreHeader = ({ cartItemCount, onCartOpen, onWishlistOpen, wishlistCount }) => {
  return (
    <div className="bg-gradient-to-br from-primary via-coral-warmth to-aurora-gold p-8 rounded-2xl text-white mb-8">
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        {/* Store Info */}
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
              <Icon name="ShoppingBag" size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold font-accent">Penguin Store</h1>
              <p className="text-white/80 text-sm">Official Pudgy Penguins Merchandise</p>
            </div>
          </div>
          
          <p className="text-white/90 text-lg mb-4 max-w-2xl">
            Discover exclusive penguin merchandise, from cozy hoodies to collectible plushies. 
            Every purchase supports the community and comes with special perks for NFT holders!
          </p>

          {/* Store Stats */}
          <div className="flex flex-wrap gap-6 text-sm">
            <div className="flex items-center gap-2">
              <Icon name="Package" size={16} className="text-white/80" />
              <span className="text-white/80">500+ Products</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Users" size={16} className="text-white/80" />
              <span className="text-white/80">25K+ Happy Customers</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Globe" size={16} className="text-white/80" />
              <span className="text-white/80">Worldwide Shipping</span>
            </div>
            <div className="flex items-center gap-2">
              <Icon name="Shield" size={16} className="text-white/80" />
              <span className="text-white/80">Secure Payments</span>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          {/* Wishlist Button */}
          <Button
            variant="outline"
            size="lg"
            iconName="Heart"
            iconPosition="left"
            onClick={onWishlistOpen}
            className="bg-white/10 backdrop-blur-sm border-white/20 text-white hover:bg-white/20 relative"
          >
            Wishlist
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-coral-warmth text-white text-xs rounded-full flex items-center justify-center font-bold">
                {wishlistCount > 9 ? '9+' : wishlistCount}
              </span>
            )}
          </Button>

          {/* Cart Button */}
          <Button
            variant="default"
            size="lg"
            iconName="ShoppingCart"
            iconPosition="left"
            onClick={onCartOpen}
            className="bg-white text-primary hover:bg-white/90 relative penguin-waddle"
          >
            Cart
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-coral-warmth text-white text-xs rounded-full flex items-center justify-center font-bold">
                {cartItemCount > 9 ? '9+' : cartItemCount}
              </span>
            )}
          </Button>
        </div>
      </div>

      {/* Special Offers Banner */}
      <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-xl border border-white/20">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-aurora-gold rounded-full flex items-center justify-center">
              <Icon name="Zap" size={16} className="text-deep-ocean" />
            </div>
            <div>
              <h3 className="font-semibold text-white">Special Offer</h3>
              <p className="text-white/80 text-sm">10% off all orders when paying with $PENGU tokens</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="bg-aurora-gold text-deep-ocean border-aurora-gold hover:bg-aurora-gold/90 font-semibold"
          >
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
};

export default StoreHeader;