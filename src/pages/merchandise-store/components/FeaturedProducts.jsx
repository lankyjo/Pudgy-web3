import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const FeaturedProducts = ({ featuredProducts, onAddToCart }) => {
  return (
    <div className="bg-gradient-to-br from-primary/5 to-coral-warmth/5 rounded-2xl border border-border p-8">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2 flex items-center justify-center gap-2">
          <Icon name="Star" size={24} className="text-aurora-gold fill-current" />
          Featured Collection
        </h2>
        <p className="text-muted-foreground">
          Exclusive designs and limited edition items handpicked by the community
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {featuredProducts?.map((product) => (
          <div key={product?.id} className="group relative">
            {/* Product Card */}
            <div className="bg-card rounded-xl border border-border overflow-hidden hover:shadow-xl transition-all duration-300 penguin-hover">
              {/* Image */}
              <div className="relative aspect-square overflow-hidden bg-muted">
                <Image
                  src={product?.image}
                  alt={product?.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                
                {/* Featured Badge */}
                <div className="absolute top-3 left-3">
                  <div className="bg-aurora-gold text-deep-ocean px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                    <Icon name="Crown" size={12} />
                    Featured
                  </div>
                </div>

                {/* Exclusive Badge */}
                {product?.isExclusive && (
                  <div className="absolute top-3 right-3">
                    <div className="bg-coral-warmth text-white px-3 py-1 rounded-full text-xs font-bold">
                      NFT Exclusive
                    </div>
                  </div>
                )}

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-deep-ocean/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-4 left-4 right-4">
                    <Button
                      variant="outline"
                      fullWidth
                      iconName="ShoppingCart"
                      iconPosition="left"
                      onClick={() => onAddToCart(product)}
                      className="bg-white/90 backdrop-blur-sm text-deep-ocean border-white hover:bg-white"
                    >
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </div>

              {/* Product Info */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-bold text-foreground text-lg line-clamp-1 flex-1">
                    {product?.name}
                  </h3>
                  <div className="flex items-center gap-1 ml-2">
                    <Icon name="Star" size={14} className="text-aurora-gold fill-current" />
                    <span className="text-sm font-medium text-foreground">{product?.rating}</span>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
                  {product?.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between">
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2">
                      <span className="text-xl font-bold text-foreground">
                        ${product?.price?.toFixed(2)}
                      </span>
                      {product?.originalPrice && product?.originalPrice > product?.price && (
                        <span className="text-sm text-muted-foreground line-through">
                          ${product?.originalPrice?.toFixed(2)}
                        </span>
                      )}
                    </div>
                    {product?.tokenDiscount && (
                      <span className="text-xs text-penguin-belly font-medium">
                        {product?.tokenDiscount}% off with $PENGU
                      </span>
                    )}
                  </div>

                  {/* Stock Indicator */}
                  <div className="text-right">
                    {product?.stock === 0 ? (
                      <span className="text-sm text-coral-warmth font-medium">Sold Out</span>
                    ) : product?.stock < 10 ? (
                      <span className="text-sm text-aurora-gold font-medium">
                        {product?.stock} left
                      </span>
                    ) : (
                      <span className="text-sm text-penguin-belly font-medium">In Stock</span>
                    )}
                  </div>
                </div>

                {/* Community Stats */}
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Icon name="Heart" size={12} />
                      <span>{product?.likes}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="MessageCircle" size={12} />
                      <span>{product?.reviews}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Icon name="Share2" size={12} />
                      <span>{product?.shares}</span>
                    </div>
                  </div>
                  
                  {product?.isLimited && (
                    <div className="flex items-center gap-1 text-xs text-coral-warmth font-medium">
                      <Icon name="Clock" size={12} />
                      Limited Time
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      {/* View All Button */}
      <div className="text-center mt-8">
        <Button
          variant="outline"
          size="lg"
          iconName="ArrowRight"
          iconPosition="right"
          className="penguin-hover"
        >
          View All Featured Items
        </Button>
      </div>
    </div>
  );
};

export default FeaturedProducts;