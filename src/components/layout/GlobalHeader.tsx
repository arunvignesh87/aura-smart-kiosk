import React from 'react';
import {
  ArrowLeft,
  XCircle,
  Globe,
  SlidersHorizontal,
  Search,
  Settings,
  ShoppingBag,
  Eye,
  Crown,
  UserCheck,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

interface GlobalHeaderProps {
  isEyeTrackingActive?: boolean;
  onToggleEyeTracking?: () => void;
}

export const GlobalHeader: React.FC<GlobalHeaderProps> = ({
  isEyeTrackingActive,
  onToggleEyeTracking,
}) => {
  const {
    currentScreen,
    goBack,
    setCancelModalOpen,
    setSearchOpen,
    setA11yModalOpen,
    setAdminDrawerOpen,
    itemCount,
    total,
    config,
    categories,
    selectedCategoryId,
    currentLanguage,
    setLanguage,
    navigate,
    activeMember,
    memberDiscountRate,
    t,
  } = useKiosk();

  const { playTap } = useSound();

  if (currentScreen === 'WELCOME') {
    return null;
  }

  const currentCategory = categories.find((c) => c.id === selectedCategoryId);

  const getTitle = () => {
    switch (currentScreen) {
      case 'MEMBER_LOGIN':
        return 'VIP Member Login';
      case 'CATEGORIES':
        return 'Menu Categories';
      case 'PRODUCTS':
        return currentCategory ? currentCategory.name : 'Select Items';
      case 'CUSTOMIZE':
        return t.customizer.title;
      case 'CART':
        return t.cart.yourOrder;
      case 'PHONE_OPT_IN':
      case 'PHONE_INPUT':
        return 'Order SMS Notifications';
      case 'ORDER_TYPE':
        return t.orderType.title;
      case 'ORDER_CONFIRM':
        return t.confirm.title;
      case 'PAYMENT':
      case 'PAYMENT_PROCESSING':
        return t.payment.title;
      case 'ORDER_SUCCESS':
        return t.success.thankYou;
      case 'ORDER_STATUS':
        return t.status.liveKitchenTitle;
      case 'PICKUP':
        return t.success.orderReady;
      default:
        return config.restaurantName;
    }
  };

  const showBackButton =
    currentScreen !== 'ORDER_SUCCESS' &&
    currentScreen !== 'ORDER_STATUS' &&
    currentScreen !== 'PICKUP';

  const showCancelButton =
    itemCount > 0 &&
    currentScreen !== 'PAYMENT_PROCESSING' &&
    currentScreen !== 'ORDER_SUCCESS' &&
    currentScreen !== 'ORDER_STATUS' &&
    currentScreen !== 'PICKUP';

  return (
    <header className="w-full bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-8 py-3.5 flex items-center justify-between z-30 shrink-0 select-none shadow-xs">
      {/* Left: Back / Cancel Order */}
      <div className="flex items-center gap-2 sm:gap-3">
        {showBackButton && (
          <button
            type="button"
            onClick={() => {
              playTap();
              goBack();
            }}
            className="kiosk-btn h-12 px-4 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm sm:text-base flex items-center gap-2 shadow-xs"
            aria-label="Go back to previous screen"
          >
            <ArrowLeft className="w-5 h-5 text-slate-700" />
            <span className="hidden sm:inline">{t.common.back}</span>
          </button>
        )}

        {showCancelButton && (
          <button
            type="button"
            onClick={() => {
              playTap();
              setCancelModalOpen(true);
            }}
            className="kiosk-btn h-12 px-3.5 rounded-2xl bg-rose-50 hover:bg-rose-100 text-rose-700 font-semibold text-xs sm:text-sm flex items-center gap-1.5"
            aria-label="Cancel current order"
          >
            <XCircle className="w-4 h-4 text-rose-500" />
            <span className="hidden md:inline">{t.common.cancelOrder}</span>
          </button>
        )}

        {!showBackButton && !showCancelButton && (
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-500 tracking-wider uppercase">
              {config.restaurantName}
            </span>
          </div>
        )}
      </div>

      {/* Center: Title / Active Member Chip */}
      <div className="text-center px-2 flex-1 max-w-lg truncate flex items-center justify-center gap-2">
        {activeMember ? (
          <div className="flex items-center gap-2 bg-gradient-to-r from-amber-500/15 via-amber-500/25 to-emerald-500/15 border border-amber-400/50 px-3.5 py-1.5 rounded-2xl text-xs sm:text-sm font-bold text-slate-900 shadow-xs truncate">
            {activeMember.avatarUrl ? (
              <img
                src={activeMember.avatarUrl}
                alt={activeMember.name}
                className="w-6 h-6 rounded-full object-cover border border-amber-400 shrink-0"
              />
            ) : (
              <Crown className="w-4 h-4 text-amber-600 shrink-0" />
            )}
            <span className="truncate">
              👑 <strong>{activeMember.name}</strong> (#{activeMember.membershipNumber})
            </span>
            <span className="bg-amber-400 text-slate-950 text-[10px] font-black px-1.5 py-0.5 rounded-md shrink-0">
              {(memberDiscountRate * 100).toFixed(0)}% OFF
            </span>
          </div>
        ) : (
          <h1 className="text-base sm:text-xl font-extrabold text-slate-900 tracking-tight truncate">
            {getTitle()}
          </h1>
        )}
      </div>

      {/* Right Action Icons: Search, Eye Tracking, A11y, Language, Cart Pill */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Eye Tracking Gaze Toggle */}
        {onToggleEyeTracking && (
          <button
            type="button"
            onClick={() => {
              playTap();
              onToggleEyeTracking();
            }}
            className={`kiosk-btn h-12 px-3 rounded-2xl font-bold text-xs sm:text-sm flex items-center gap-1.5 transition-colors shadow-xs ${
              isEyeTrackingActive
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/20 ring-2 ring-emerald-400/50'
                : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
            }`}
            aria-label="Toggle Eye Tracking navigation"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden lg:inline">
              {isEyeTrackingActive ? 'Eye Gaze: ON' : 'Eye Gaze'}
            </span>
          </button>
        )}

        {/* Search */}
        <button
          type="button"
          onClick={() => {
            playTap();
            setSearchOpen(true);
          }}
          className="kiosk-btn w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shadow-xs"
          aria-label="Search food menu"
        >
          <Search className="w-5 h-5" />
        </button>

        {/* Language Picker Pill */}
        <div className="relative group">
          <button
            type="button"
            className="kiosk-btn h-12 px-3 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs sm:text-sm flex items-center gap-1.5"
            aria-label="Switch language"
          >
            <Globe className="w-4 h-4 text-slate-500" />
            <span className="uppercase">{currentLanguage}</span>
          </button>
          <div className="absolute right-0 mt-1 w-32 bg-white rounded-2xl shadow-xl border border-slate-100 p-1.5 hidden group-hover:block z-40">
            {[
              { code: 'en', label: 'English' },
              { code: 'es', label: 'Español' },
              { code: 'fr', label: 'Français' },
              { code: 'ja', label: '日本語' },
            ].map((lang) => (
              <button
                key={lang.code}
                type="button"
                onClick={() => {
                  playTap();
                  setLanguage(lang.code);
                }}
                className={`w-full px-3 py-2 text-left rounded-xl text-xs font-semibold ${
                  currentLanguage === lang.code
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>
        </div>

        {/* Accessibility Button */}
        <button
          type="button"
          onClick={() => {
            playTap();
            setA11yModalOpen(true);
          }}
          className="kiosk-btn w-12 h-12 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 flex items-center justify-center shadow-xs"
          aria-label="Open accessibility settings"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* Admin Drawer Trigger */}
        <button
          type="button"
          onClick={() => {
            playTap();
            setAdminDrawerOpen(true);
          }}
          className="kiosk-btn w-9 h-12 rounded-xl text-slate-400 hover:text-slate-700 flex items-center justify-center"
          aria-label="Open admin settings"
        >
          <SlidersHorizontal className="w-4 h-4" />
        </button>

        {/* Cart Review Pill Button */}
        {currentScreen !== 'CART' &&
          currentScreen !== 'PAYMENT_PROCESSING' &&
          currentScreen !== 'ORDER_SUCCESS' &&
          currentScreen !== 'ORDER_STATUS' &&
          currentScreen !== 'PICKUP' && (
            <button
              type="button"
              onClick={() => {
                playTap();
                navigate('CART');
              }}
              className="kiosk-btn h-12 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-sm sm:text-base flex items-center gap-2.5 shadow-md shadow-slate-900/10 shrink-0"
              aria-label={`View cart, ${itemCount} items, total ${config.currencySymbol}${total.toFixed(2)}`}
            >
              <div className="relative">
                <ShoppingBag className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-emerald-500 text-white text-[11px] font-extrabold flex items-center justify-center shadow-xs">
                    {itemCount}
                  </span>
                )}
              </div>
              <span className="hidden sm:inline font-mono">
                {config.currencySymbol}{total.toFixed(2)}
              </span>
            </button>
          )}
      </div>
    </header>
  );
};
