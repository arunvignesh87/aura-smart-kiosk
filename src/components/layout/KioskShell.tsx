import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useKiosk } from '../../context/KioskContext';
import { useEyeTracking } from '../../hooks/useEyeTracking';
import { GlobalHeader } from './GlobalHeader';
import { FloatingCartBar } from './FloatingCartBar';
import { WelcomeScreen } from '../screens/WelcomeScreen';
import { MemberLoginScreen } from '../screens/MemberLoginScreen';
import { CategoryScreen } from '../screens/CategoryScreen';
import { ProductListScreen } from '../screens/ProductListScreen';
import { ProductCustomizerScreen } from '../screens/ProductCustomizerScreen';
import { CartScreen } from '../screens/CartScreen';
import { PhoneOptInScreen } from '../screens/PhoneOptInScreen';
import { PhoneInputScreen } from '../screens/PhoneInputScreen';
import { OrderTypeScreen } from '../screens/OrderTypeScreen';
import { OrderConfirmScreen } from '../screens/OrderConfirmScreen';
import { PaymentScreen } from '../screens/PaymentScreen';
import { PaymentProcessingScreen } from '../screens/PaymentProcessingScreen';
import { OrderSuccessScreen } from '../screens/OrderSuccessScreen';
import { OrderStatusScreen } from '../screens/OrderStatusScreen';
import { PickupScreen } from '../screens/PickupScreen';

import { AmbientVoiceBar } from '../common/AmbientVoiceBar';
import { GazeCursor } from '../common/GazeCursor';
import { EyeTrackingOverlay } from '../common/EyeTrackingOverlay';
import { AccessibilityModal } from '../common/AccessibilityModal';
import { AdminDrawer } from '../common/AdminDrawer';
import { IdleWarningModal } from '../common/IdleWarningModal';
import { CancelOrderModal } from '../common/CancelOrderModal';
import { SearchModal } from '../search/SearchModal';

export const KioskShell: React.FC = () => {
  const { currentScreen, a11y } = useKiosk();

  // Next-Gen Eye Tracking State
  const {
    isEyeTrackingActive,
    gazePoint,
    dwellProgress,
    hoveredElement,
    settings,
    cameraError,
    isCalibrating,
    setSettings,
    setIsCalibrating,
    registerPreviewVideo,
    startEyeTracking,
    stopEyeTracking,
    toggleEyeTracking,
    calibrateCenter,
  } = useEyeTracking();

  const renderScreen = () => {
    switch (currentScreen) {
      case 'WELCOME':
        return <WelcomeScreen key="welcome" />;
      case 'MEMBER_LOGIN':
        return <MemberLoginScreen key="member_login" />;
      case 'CATEGORIES':
        return <CategoryScreen key="categories" />;
      case 'PRODUCTS':
        return <ProductListScreen key="products" />;
      case 'CUSTOMIZE':
        return <ProductCustomizerScreen key="customize" />;
      case 'CART':
        return <CartScreen key="cart" />;
      case 'PHONE_OPT_IN':
        return <PhoneOptInScreen key="phone_opt_in" />;
      case 'PHONE_INPUT':
        return <PhoneInputScreen key="phone_input" />;
      case 'ORDER_TYPE':
        return <OrderTypeScreen key="order_type" />;
      case 'ORDER_CONFIRM':
        return <OrderConfirmScreen key="order_confirm" />;
      case 'PAYMENT':
        return <PaymentScreen key="payment" />;
      case 'PAYMENT_PROCESSING':
        return <PaymentProcessingScreen key="payment_processing" />;
      case 'ORDER_SUCCESS':
        return <OrderSuccessScreen key="order_success" />;
      case 'ORDER_STATUS':
        return <OrderStatusScreen key="order_status" />;
      case 'PICKUP':
        return <PickupScreen key="pickup" />;
      default:
        return <WelcomeScreen key="welcome" />;
    }
  };

  const transitionProps = a11y.reducedMotion
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: { opacity: 0, scale: 0.99 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.99 },
        transition: { duration: 0.22, ease: 'easeOut' },
      };

  return (
    <div className="w-screen h-screen overflow-hidden flex flex-col bg-slate-950 text-slate-900 select-none relative">
      {/* Global Kiosk Header */}
      <GlobalHeader
        isEyeTrackingActive={isEyeTrackingActive}
        onToggleEyeTracking={toggleEyeTracking}
      />

      {/* Non-Intrusive Ambient Hands-Free Voice Assistant Bar */}
      <AmbientVoiceBar />

      {/* Floating Gaze Laser Reticle with Radial Dwell-Click Ring */}
      <GazeCursor
        gazePoint={gazePoint}
        dwellProgress={dwellProgress}
        isHoveringInteractive={Boolean(hoveredElement)}
        visible={isEyeTrackingActive && settings.showGazeReticle}
      />

      {/* Main Screen Content Router */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentScreen}
            {...(transitionProps as any)}
            className="w-full h-full flex-1 flex flex-col overflow-hidden"
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Sticky Bottom Summary Bar when browsing */}
      <FloatingCartBar />

      {/* Next-Gen Eye-Tracking Picture-in-Picture Monitor & 9-Point Calibration */}
      <EyeTrackingOverlay
        isActive={isEyeTrackingActive}
        onRegisterVideo={registerPreviewVideo}
        gazePoint={gazePoint}
        dwellProgress={dwellProgress}
        hoveredElement={hoveredElement}
        settings={settings}
        cameraError={cameraError}
        isCalibrating={isCalibrating}
        onToggleActive={toggleEyeTracking}
        onStartTracking={startEyeTracking}
        onStopTracking={stopEyeTracking}
        onCalibrateCenter={calibrateCenter}
        onUpdateSettings={(newVals) => setSettings((prev) => ({ ...prev, ...newVals }))}
        onSetCalibrating={setIsCalibrating}
      />

      {/* Overlays, Drawers & Modals */}
      <AccessibilityModal />
      <AdminDrawer />
      <IdleWarningModal />
      <CancelOrderModal />
      <SearchModal />
    </div>
  );
};
