import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import Button from './Button';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { name: 'Home', path: '/homepage', icon: 'Home' },
    { name: 'NFT Gallery', path: '/nft-collection-gallery', icon: 'Image' },
    { name: 'Tokenomics', path: '/tokenomics-dashboard', icon: 'TrendingUp' },
    { name: 'Roadmap', path: '/roadmap-experience', icon: 'Map' },
    { name: 'Store', path: '/merchandise-store', icon: 'ShoppingBag' }
  ];

  const isActivePath = (path) => location?.pathname === path;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border">
      <div className="flex items-center justify-between h-16 px-4 lg:px-6">
        {/* Logo Section */}
        <Link to="/homepage" className="flex items-center space-x-3 group">
          <div className="relative">
            <div className="w-10 h-10 bg-gradient-to-br from-primary to-coral-warmth rounded-full flex items-center justify-center penguin-hover">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                className="text-white"
              >
                <path
                  d="M12 2C8.5 2 6 4.5 6 8c0 2 1 4 2 5.5L7 18c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2l-1-4.5C17 12 18 10 18 8c0-3.5-2.5-6-6-6z"
                  fill="currentColor"
                />
                <circle cx="10" cy="8" r="1" fill="white" />
                <circle cx="14" cy="8" r="1" fill="white" />
                <path
                  d="M12 10c-.5 0-1 .2-1.3.5-.2.2-.2.5 0 .7.3.3.8.3 1.1 0 .4-.4 1-.4 1.4 0 .3.3.8.3 1.1 0 .2-.2.2-.5 0-.7C13 10.2 12.5 10 12 10z"
                  fill="#FF6B35"
                />
              </svg>
            </div>
          </div>
          <div className="hidden sm:block">
            <h1 className="text-xl font-bold text-foreground font-accent">
              Pudgy Penguins Hub
            </h1>
            <p className="text-xs text-muted-foreground -mt-1">
              Join the Colony
            </p>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center space-x-1">
          {navigationItems?.map((item) => (
            <Link
              key={item?.path}
              to={item?.path}
              className={`flex items-center space-x-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 penguin-hover ${
                isActivePath(item?.path)
                  ? 'bg-primary text-primary-foreground shadow-ice'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              }`}
            >
              <Icon 
                name={item?.icon} 
                size={16} 
                className={`transition-transform duration-300 ${
                  isActivePath(item?.path) ? 'scale-110' : 'group-hover:scale-105'
                }`}
              />
              <span>{item?.name}</span>
            </Link>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center space-x-3">
          <Button
            variant="outline"
            size="sm"
            iconName="Wallet"
            iconPosition="left"
            className="penguin-hover"
          >
            Connect Wallet
          </Button>
          <Button
            variant="default"
            size="sm"
            className="bg-gradient-to-r from-primary to-coral-warmth hover:from-primary/90 hover:to-coral-warmth/90 penguin-waddle"
          >
            Join Colony
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden"
          onClick={toggleMobileMenu}
        >
          <Icon 
            name={isMobileMenuOpen ? "X" : "Menu"} 
            size={24}
            className="transition-transform duration-300"
          />
        </Button>
      </div>
      {/* Mobile Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-background border-t border-border">
          <div className="px-4 py-4 space-y-2">
            {navigationItems?.map((item) => (
              <Link
                key={item?.path}
                to={item?.path}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center space-x-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300 ${
                  isActivePath(item?.path)
                    ? 'bg-primary text-primary-foreground shadow-ice'
                    : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                }`}
              >
                <Icon 
                  name={item?.icon} 
                  size={18}
                  className="transition-transform duration-300"
                />
                <span>{item?.name}</span>
              </Link>
            ))}
            
            {/* Mobile Actions */}
            <div className="pt-4 space-y-2 border-t border-border">
              <Button
                variant="outline"
                fullWidth
                iconName="Wallet"
                iconPosition="left"
                className="justify-center"
              >
                Connect Wallet
              </Button>
              <Button
                variant="default"
                fullWidth
                className="bg-gradient-to-r from-primary to-coral-warmth hover:from-primary/90 hover:to-coral-warmth/90 justify-center"
              >
                Join Colony
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;