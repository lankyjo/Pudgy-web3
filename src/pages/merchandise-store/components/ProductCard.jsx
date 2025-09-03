import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductCard = ({ product, onAddToCart, onToggleWishlist }) => {
  const [selectedVariant, setSelectedVariant] = useState(product?.variants?.[0] || null);
  const [isWishlisted, setIsWishlisted] = useState(product?.isWishlisted || false);

  const handleWishlistToggle = () => {
    setIsWishlisted(!isWishlisted);
    onToggleWishlist?.(product?.id, !isWishlisted);
  };

  const handleAddToCart = () => {
    onAddToCart?.(product, selectedVariant);
  };

  const formatPrice = (price) => {
    return `$${price?.toFixed(2)}`;
  };

  return (
    <div className="bg-card rounded-xl border border-border overflow-hidden group hover:shadow-lg transition-all duration-300 penguin-hover">
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={product?.image}
          alt={product?.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product?.isExclusive && (
            <span className="bg-aurora-gold text-deep-ocean px-2 py-1 rounded-full text-xs font-medium">
              NFT Exclusive
            </span>
          )}
          {product?.isLimited && (
            <span className="bg-coral-warmth text-white px-2 py-1 rounded-full text-xs font-medium">
              Limited Edition
            </span>
          )}
          {product?.isNew && (
            <span className="bg-penguin-belly text-white px-2 py-1 rounded-full text-xs font-medium">
              New
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={handleWishlistToggle}
          className="absolute top-3 right-3 w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors duration-200"
        >
          <Icon
            name={isWishlisted ? "Heart" : "Heart"}
            size={16}
            className={`transition-colors duration-200 ${
              isWishlisted ? 'text-coral-warmth fill-current' : 'text-penguin-gray'
            }`}
          />
        </button>

        {/* Quick View Overlay */}
        <div className="absolute inset-0 bg-deep-ocean/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <Button
            variant="outline"
            size="sm"
            iconName="Eye"
            iconPosition="left"
            className="bg-white text-deep-ocean border-white hover:bg-ice-sheet"
          >
            Quick View
          </Button>
        </div>
      </div>
      {/* Product Info */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-2">
          <h3 className="font-semibold text-foreground text-sm line-clamp-2 flex-1">
            {product?.name}
          </h3>
          <div className="flex items-center gap-1 ml-2">
            <Icon name="Star" size={12} className="text-aurora-gold fill-current" />
            <span className="text-xs text-muted-foreground">{product?.rating}</span>
          </div>
        </div>

        <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
          {product?.description}
        </p>

        {/* Variants */}
        {product?.variants && product?.variants?.length > 0 && (
          <div className="mb-3">
            <div className="flex flex-wrap gap-1">
              {product?.variants?.slice(0, 4)?.map((variant) => (
                <button
                  key={variant?.id}
                  onClick={() => setSelectedVariant(variant)}
                  className={`w-6 h-6 rounded-full border-2 transition-all duration-200 ${
                    selectedVariant?.id === variant?.id
                      ? 'border-primary scale-110' :'border-border hover:border-primary/50'
                  }`}
                  style={{ backgroundColor: variant?.color }}
                  title={variant?.name}
                />
              ))}
              {product?.variants?.length > 4 && (
                <span className="text-xs text-muted-foreground self-center ml-1">
                  +{product?.variants?.length - 4}
                </span>
              )}
            </div>
          </div>
        )}

        {/* Price and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="font-bold text-foreground">
                {formatPrice(selectedVariant?.price || product?.price)}
              </span>
              {product?.originalPrice && product?.originalPrice > (selectedVariant?.price || product?.price) && (
                <span className="text-xs text-muted-foreground line-through">
                  {formatPrice(product?.originalPrice)}
                </span>
              )}
            </div>
            {product?.tokenDiscount && (
              <span className="text-xs text-penguin-belly font-medium">
                {product?.tokenDiscount}% off with $PENGU
              </span>
            )}
          </div>

          <Button
            variant="default"
            size="sm"
            iconName="ShoppingCart"
            iconPosition="left"
            onClick={handleAddToCart}
            className="bg-primary hover:bg-primary/90 text-white"
          >
            Add
          </Button>
        </div>

        {/* Stock Status */}
        {product?.stock !== undefined && (
          <div className="mt-2">
            {product?.stock === 0 ? (
              <span className="text-xs text-coral-warmth font-medium">Out of Stock</span>
            ) : product?.stock < 10 ? (
              <span className="text-xs text-aurora-gold font-medium">
                Only {product?.stock} left!
              </span>
            ) : (
              <span className="text-xs text-penguin-belly font-medium">In Stock</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductCard;