import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ShoppingCart = ({ isOpen, onClose, cartItems, onUpdateQuantity, onRemoveItem, onCheckout }) => {
  const [paymentMethod, setPaymentMethod] = useState('crypto');

  const calculateSubtotal = () => {
    return cartItems?.reduce((total, item) => total + (item?.price * item?.quantity), 0);
  };

  const calculateDiscount = () => {
    if (paymentMethod === 'crypto') {
      return calculateSubtotal() * 0.1; // 10% crypto discount
    }
    return 0;
  };

  const calculateTotal = () => {
    return calculateSubtotal() - calculateDiscount();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-deep-ocean/50 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* Cart Panel */}
      <div className="absolute right-0 top-0 h-full w-full max-w-md bg-background border-l border-border shadow-2xl">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-border">
            <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
              <Icon name="ShoppingCart" size={20} className="text-primary" />
              Shopping Cart ({cartItems?.length})
            </h2>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="hover:bg-muted"
            >
              <Icon name="X" size={20} />
            </Button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cartItems?.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon name="ShoppingCart" size={24} className="text-muted-foreground" />
                </div>
                <h3 className="font-semibold text-foreground mb-2">Your cart is empty</h3>
                <p className="text-muted-foreground text-sm mb-4">
                  Add some penguin merchandise to get started!
                </p>
                <Button
                  variant="outline"
                  onClick={onClose}
                  iconName="ArrowLeft"
                  iconPosition="left"
                >
                  Continue Shopping
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                {cartItems?.map((item) => (
                  <div key={`${item?.id}-${item?.variant?.id || 'default'}`} className="flex gap-4 p-4 bg-card rounded-lg border border-border">
                    <div className="w-16 h-16 bg-muted rounded-lg overflow-hidden flex-shrink-0">
                      <Image
                        src={item?.image}
                        alt={item?.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-medium text-foreground text-sm line-clamp-1">
                        {item?.name}
                      </h4>
                      {item?.variant && (
                        <p className="text-xs text-muted-foreground">
                          {item?.variant?.name}
                        </p>
                      )}
                      <div className="flex items-center justify-between mt-2">
                        <span className="font-semibold text-foreground">
                          ${item?.price?.toFixed(2)}
                        </span>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            className="w-6 h-6"
                            onClick={() => onUpdateQuantity(item?.id, item?.variant?.id, Math.max(0, item?.quantity - 1))}
                          >
                            <Icon name="Minus" size={12} />
                          </Button>
                          <span className="text-sm font-medium w-8 text-center">
                            {item?.quantity}
                          </span>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="w-6 h-6"
                            onClick={() => onUpdateQuantity(item?.id, item?.variant?.id, item?.quantity + 1)}
                          >
                            <Icon name="Plus" size={12} />
                          </Button>
                        </div>
                      </div>
                    </div>
                    
                    <Button
                      variant="ghost"
                      size="icon"
                      className="w-6 h-6 text-coral-warmth hover:text-coral-warmth hover:bg-coral-warmth/10"
                      onClick={() => onRemoveItem(item?.id, item?.variant?.id)}
                    >
                      <Icon name="Trash2" size={14} />
                    </Button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Checkout Section */}
          {cartItems?.length > 0 && (
            <div className="border-t border-border p-6 space-y-4">
              {/* Payment Method */}
              <div>
                <h4 className="font-medium text-foreground mb-3">Payment Method</h4>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    onClick={() => setPaymentMethod('crypto')}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                      paymentMethod === 'crypto' ?'border-primary bg-primary/10 text-primary' :'border-border text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon name="Coins" size={16} />
                      Crypto (10% off)
                    </div>
                  </button>
                  <button
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                      paymentMethod === 'card' ?'border-primary bg-primary/10 text-primary' :'border-border text-muted-foreground hover:border-primary/50'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <Icon name="CreditCard" size={16} />
                      Card
                    </div>
                  </button>
                </div>
              </div>

              {/* Order Summary */}
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="text-foreground">${calculateSubtotal()?.toFixed(2)}</span>
                </div>
                {calculateDiscount() > 0 && (
                  <div className="flex justify-between">
                    <span className="text-penguin-belly">Crypto Discount (10%)</span>
                    <span className="text-penguin-belly">-${calculateDiscount()?.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between font-semibold text-base pt-2 border-t border-border">
                  <span>Total</span>
                  <span>${calculateTotal()?.toFixed(2)}</span>
                </div>
              </div>

              {/* Checkout Button */}
              <Button
                variant="default"
                fullWidth
                size="lg"
                onClick={() => onCheckout(paymentMethod)}
                iconName={paymentMethod === 'crypto' ? 'Coins' : 'CreditCard'}
                iconPosition="left"
                className="bg-gradient-to-r from-primary to-coral-warmth hover:from-primary/90 hover:to-coral-warmth/90"
              >
                Checkout with {paymentMethod === 'crypto' ? 'Crypto' : 'Card'}
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;