import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import {
  CheckCircle2,
  Clock,
  Flame,
  Utensils,
  PackageCheck,
  Smartphone,
  MessageSquare,
  ArrowRight,
  Sparkles,
  Crown,
  UserCheck,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';

export const OrderStatusScreen: React.FC = () => {
  const { currentOrder, updateOrderStatus, navigate, resetKiosk, activeMember, config, t } = useKiosk();
  const { playTap, playSuccessChime, playSmsReceive } = useSound();

  const [currentStepIndex, setCurrentStepIndex] = useState<number>(0);
  const [smsDelivered, setSmsDelivered] = useState<boolean>(false);
  const [showPhoneMockup, setShowPhoneMockup] = useState<boolean>(false);

  // Speed multiplier
  const speed = config.kitchenPrepSpeed || 'FAST';
  const stepDelayMs = speed === 'INSTANT' ? 1200 : speed === 'FAST' ? 2400 : 4500;

  const orderNum = currentOrder ? currentOrder.orderNumber : 'A142';
  const member = currentOrder?.member || activeMember;
  const phoneNumber = currentOrder?.phoneNumber || member?.phone || '9876543210';
  const memberNumber = currentOrder?.membershipNumber || member?.membershipNumber || 'M000001';
  const memberName = member ? member.name : 'Valued Customer';

  useEffect(() => {
    // Pipeline: RECEIVED (0) -> PREPARING (1) -> PLATING (2) -> READY (3)
    const t1 = setTimeout(() => {
      setCurrentStepIndex(1);
      updateOrderStatus('PREPARING');
      playTap();
    }, stepDelayMs);

    const t2 = setTimeout(() => {
      setCurrentStepIndex(2);
      updateOrderStatus('PLATING');
      playTap();
    }, stepDelayMs * 2);

    const t3 = setTimeout(() => {
      setCurrentStepIndex(3);
      updateOrderStatus('READY');
      playSuccessChime();

      // Confetti
      try {
        confetti({
          particleCount: 100,
          spread: 80,
          origin: { y: 0.5 },
          colors: ['#10B981', '#F59E0B', '#3B82F6'],
        });
      } catch (e) {}

      // Trigger SMS notification after 800ms
      setTimeout(() => {
        setSmsDelivered(true);
        setShowPhoneMockup(true);
        playSmsReceive();
      }, 800);
    }, stepDelayMs * 3);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, [stepDelayMs, updateOrderStatus, playTap, playSuccessChime, playSmsReceive]);

  const steps = [
    {
      title: t.status.step1,
      desc: t.status.step1Desc,
      icon: Clock,
      statusKey: 'RECEIVED',
    },
    {
      title: t.status.step2,
      desc: t.status.step2Desc,
      icon: Flame,
      statusKey: 'PREPARING',
    },
    {
      title: t.status.step3,
      desc: t.status.step3Desc,
      icon: Utensils,
      statusKey: 'PLATING',
    },
    {
      title: t.status.step4,
      desc: t.status.step4Desc,
      icon: PackageCheck,
      statusKey: 'READY',
    },
  ];

  const handleGoToPickup = () => {
    playTap();
    navigate('PICKUP');
  };

  return (
    <div className="w-full h-full flex-1 flex flex-col p-4 sm:p-8 bg-slate-50 overflow-y-auto pb-28">
      <div className="max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Left Column: Live Kitchen Tracker Status */}
        <div className="lg:col-span-8 bg-white rounded-3xl sm:rounded-[36px] p-6 sm:p-8 border border-slate-200/80 shadow-xl flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between pb-6 border-b border-slate-100">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
                Live Kitchen Status
              </span>
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight mt-1">
                Order #{orderNum}
              </h2>
            </div>

            <div className="flex flex-col items-end gap-1">
              <div className="px-4 py-2 rounded-2xl bg-slate-900 text-white font-mono text-xs sm:text-sm font-bold shadow-xs">
                {currentOrder?.orderType === 'DINE_IN'
                  ? `Table #${currentOrder.tableNumber || '14'}`
                  : 'Take Out (Counter A)'}
              </div>
              {member && (
                <span className="text-[11px] font-bold text-amber-600 flex items-center gap-1">
                  <Crown className="w-3 h-3" />
                  <span>VIP #{memberNumber}</span>
                </span>
              )}
            </div>
          </div>

          {/* Member Banner if active */}
          {member && (
            <div className="mt-4 p-3 bg-gradient-to-r from-amber-500/10 to-amber-500/20 border border-amber-300 rounded-2xl flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Crown className="w-4 h-4 text-amber-600" />
                <span className="text-xs font-extrabold text-amber-950">
                  {member.tier} VIP: {memberName} (Member #{memberNumber})
                </span>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                SMS Alerts to: {phoneNumber}
              </span>
            </div>
          )}

          {/* Step Progression Timeline */}
          <div className="my-8 space-y-6">
            {steps.map((step, idx) => {
              const isDone = idx < currentStepIndex;
              const isCurrent = idx === currentStepIndex;
              const isPending = idx > currentStepIndex;
              const StepIcon = step.icon;

              return (
                <div key={idx} className="flex items-start gap-4 sm:gap-6 relative">
                  {/* Vertical connector line */}
                  {idx < steps.length - 1 && (
                    <div
                      className={`absolute left-6 sm:left-7 top-14 bottom-[-24px] w-1 transition-colors duration-500 ${
                        isDone ? 'bg-emerald-500' : 'bg-slate-200'
                      }`}
                    />
                  )}

                  {/* Icon Circle */}
                  <div
                    className={`w-12 h-12 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center font-bold text-base transition-all duration-300 z-10 shrink-0 ${
                      isDone
                        ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                        : isCurrent
                        ? 'bg-slate-900 text-emerald-400 ring-4 ring-emerald-400/30 shadow-lg'
                        : 'bg-slate-100 text-slate-400 border border-slate-200'
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-6 h-6 stroke-[2.5]" />
                    ) : (
                      <StepIcon
                        className={`w-6 h-6 ${isCurrent ? 'animate-bounce' : ''}`}
                      />
                    )}
                  </div>

                  {/* Step Info */}
                  <div className="flex-1 min-w-0 pt-1">
                    <div className="flex items-center justify-between">
                      <h3
                        className={`text-base sm:text-lg font-black ${
                          isCurrent
                            ? 'text-slate-900'
                            : isDone
                            ? 'text-slate-800'
                            : 'text-slate-400'
                        }`}
                      >
                        {step.title}
                      </h3>
                      {isCurrent && (
                        <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-extrabold animate-pulse">
                          In Progress...
                        </span>
                      )}
                      {isDone && (
                        <span className="text-xs font-bold text-emerald-600">
                          Complete
                        </span>
                      )}
                    </div>
                    <p
                      className={`text-xs sm:text-sm mt-0.5 ${
                        isCurrent ? 'text-slate-600 font-medium' : 'text-slate-400'
                      }`}
                    >
                      {step.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Action to proceed to final pickup counter screen */}
          {currentStepIndex === 3 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3"
            >
              <button
                type="button"
                onClick={handleGoToPickup}
                className="kiosk-btn flex-1 py-4.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base shadow-xl shadow-emerald-600/30 flex items-center justify-center gap-3"
              >
                <span>Proceed to Pickup Counter</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => {
                  playTap();
                  resetKiosk(true);
                }}
                className="kiosk-btn py-4.5 px-6 rounded-2xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold text-xs"
              >
                Start New Order
              </button>
            </motion.div>
          )}
        </div>

        {/* Right Column: Simulated Customer Smartphone SMS Push Alert */}
        <div className="lg:col-span-4 flex flex-col items-center">
          <div className="w-full max-w-xs bg-slate-900 rounded-[42px] p-4 shadow-2xl border-4 border-slate-800 relative">
            {/* Phone Notch & Speaker */}
            <div className="w-24 h-4 bg-slate-800 rounded-full mx-auto mb-3 flex items-center justify-center">
              <div className="w-2 h-2 rounded-full bg-slate-700 mr-2" />
              <div className="w-8 h-1 bg-slate-700 rounded-full" />
            </div>

            {/* Phone Screen Canvas */}
            <div className="w-full min-h-[400px] bg-slate-950 rounded-[32px] p-4 text-white flex flex-col justify-between overflow-hidden relative border border-slate-800">
              {/* Phone Status Bar */}
              <div className="flex items-center justify-between text-[11px] text-slate-400 pb-2 border-b border-slate-800">
                <span className="font-semibold">9:41 AM</span>
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px]">5G</span>
                  <div className="w-4 h-2 border border-slate-400 rounded-xs flex items-center p-0.5">
                    <div className="w-full h-full bg-emerald-400" />
                  </div>
                </div>
              </div>

              {/* Recipient info */}
              <div className="py-1 text-center text-[10px] text-slate-400 font-mono">
                SMS to: <strong className="text-amber-400">{memberName}</strong> ({phoneNumber})
              </div>

              {/* Central SMS Mockup Alert */}
              <div className="my-auto space-y-2">
                <AnimatePresence>
                  {smsDelivered ? (
                    <motion.div
                      initial={{ scale: 0.85, opacity: 0, y: 15 }}
                      animate={{ scale: 1, opacity: 1, y: 0 }}
                      className="p-3.5 rounded-2xl bg-slate-900 border border-emerald-500/60 shadow-xl space-y-2"
                    >
                      <div className="flex items-center justify-between text-xs text-emerald-400 font-bold">
                        <div className="flex items-center gap-1.5">
                          <MessageSquare className="w-3.5 h-3.5" />
                          <span>Aura Bistro SMS</span>
                        </div>
                        <span className="text-[10px] text-slate-400">Just now</span>
                      </div>
                      <p className="text-xs text-slate-200 leading-snug font-medium">
                        🎉 Hi <strong className="text-amber-300">{memberName}</strong>! Your VIP Order <strong className="text-emerald-400">#{orderNum}</strong> (Membership <strong className="text-amber-400">#{memberNumber}</strong>) is fresh & ready for pickup at Counter A. Enjoy your meal!
                      </p>
                      <div className="pt-1.5 border-t border-slate-800 text-[10px] text-emerald-400 font-mono flex items-center justify-between">
                        <span>VIP 20% Applied</span>
                        <span>+345 Pts Added</span>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="text-center py-8 text-slate-500">
                      <Smartphone className="w-10 h-10 mx-auto mb-2 text-slate-600 animate-pulse" />
                      <p className="text-xs font-semibold">
                        Waiting for pickup SMS to {phoneNumber}...
                      </p>
                    </div>
                  )}
                </AnimatePresence>
              </div>

              {/* Phone Home Bar */}
              <div className="w-20 h-1 bg-slate-700 rounded-full mx-auto mt-2" />
            </div>
          </div>

          <span className="text-xs font-semibold text-slate-400 mt-3 text-center">
            Simulated Customer SMS Alert for #{memberNumber}
          </span>
        </div>
      </div>
    </div>
  );
};
