import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ScanFace,
  Crown,
  Sparkles,
  ArrowRight,
  UserCheck,
  Phone,
  Gift,
  Percent,
  CheckCircle2,
  XCircle,
  UserX,
  Camera,
  Fingerprint,
  ShieldCheck,
  Zap,
  RotateCcw,
  Users,
} from 'lucide-react';
import { useKiosk } from '../../context/KioskContext';
import { useSound } from '../../context/SoundContext';
import { REGISTERED_MEMBERS } from '../../data/membersData';
import { MemberProfile } from '../../types/kiosk';
import { TouchKeypad } from '../common/TouchKeypad';
import { faceEngine, MultiMatchResult } from '../../utils/faceMatcher';

type TabMode = 'FACE_ID' | 'PHONE' | 'DIRECTORY';

export const MemberLoginScreen: React.FC = () => {
  const { loginMember, setPhoneNumber, navigate, config, t } = useKiosk();
  const { playTap, playVictory, playWarning } = useSound();

  const [tabMode, setTabMode] = useState<TabMode>('FACE_ID');
  const [scanState, setScanState] = useState<'SCANNING' | 'VERIFIED' | 'NOT_FOUND'>('SCANNING');
  const [liveConfidence, setLiveConfidence] = useState<number>(0);
  const [hasFaceInView, setHasFaceInView] = useState<boolean>(false);
  const [scannedMember, setScannedMember] = useState<MemberProfile | null>(null);
  const [manualPhone, setManualPhone] = useState<string>('');
  const [cameraError, setCameraError] = useState<boolean>(false);
  const [telemetryText, setTelemetryText] = useState<string>('Biometric AI ready • Align your face');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const consecutiveMatchesRef = useRef<number>(0);
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const arunMember = REGISTERED_MEMBERS.find((m) => m.id === 'member_arun') || REGISTERED_MEMBERS[0];

  // 1. Initialize Invariant Biometric Engine in Background
  useEffect(() => {
    let active = true;

    const initEngineAndCamera = async () => {
      for (const m of REGISTERED_MEMBERS) {
        if (m.avatarUrl) {
          await faceEngine.enrollMember(m, m.avatarUrl);
        }
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'user', width: 640, height: 480 },
          audio: false,
        });

        if (active && videoRef.current) {
          videoRef.current.srcObject = stream;
          streamRef.current = stream;
          await videoRef.current.play();
          setScanState('SCANNING');
          setTelemetryText('Align face inside scanner reticle');
        }
      } catch (e) {
        console.warn('Face ID camera error:', e);
        if (active) {
          setCameraError(true);
          setScanState('SCANNING');
          setTelemetryText('Camera not available — use phone lookup or directory');
        }
      }
    };

    initEngineAndCamera();

    return () => {
      active = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((t) => t.stop());
      }
      if (scanIntervalRef.current) {
        clearInterval(scanIntervalRef.current);
      }
    };
  }, []);

  // 2. Real-Time Invariant Computer Vision Matching Loop
  useEffect(() => {
    if (tabMode !== 'FACE_ID' || scanState !== 'SCANNING') return;

    let scanTimer = 0;
    const scanInterval = setInterval(() => {
      if (!videoRef.current || videoRef.current.readyState < 2) return;

      scanTimer += 300;

      try {
        const result: MultiMatchResult = faceEngine.matchLiveFaceAgainstDatabase(videoRef.current);
        setHasFaceInView(result.hasFace);
        setLiveConfidence(result.bestConfidence);

        if (!result.hasFace) {
          setTelemetryText('Looking for face in camera view...');
          consecutiveMatchesRef.current = 0;
          return;
        }

        if (result.isMatch && result.bestMember) {
          consecutiveMatchesRef.current += 1;
          setTelemetryText(`Biometric Authenticated (${result.bestConfidence}%)`);

          if (consecutiveMatchesRef.current >= 2) {
            clearInterval(scanInterval);
            handleVerifyMember(result.bestMember, result.bestConfidence);
          }
        } else {
          consecutiveMatchesRef.current = 0;
          setTelemetryText(result.diagnosticMessage || `Scanning biometrics... (${result.bestConfidence}%)`);

          if (scanTimer >= 9000) {
            clearInterval(scanInterval);
            setScanState('NOT_FOUND');
            playWarning();
          }
        }
      } catch (err) {
        console.warn('Frame analysis error:', err);
      }
    }, 300);

    scanIntervalRef.current = scanInterval;

    return () => {
      clearInterval(scanInterval);
    };
  }, [tabMode, scanState, playWarning]);

  const handleVerifyMember = (member: MemberProfile, confidenceScore = 98.4) => {
    setScannedMember({ ...member, matchedConfidence: confidenceScore });
    setScanState('VERIFIED');
    setPhoneNumber(member.phone);
    playVictory();

    // Route to DINING OPTION (Dine In or Take Away)
    setTimeout(() => {
      loginMember({ ...member, matchedConfidence: confidenceScore });
      navigate('ORDER_TYPE');
    }, 2200);
  };

  const handleRetryScan = () => {
    playTap();
    setScanState('SCANNING');
    setLiveConfidence(0);
    consecutiveMatchesRef.current = 0;
    setTelemetryText('Scanning live camera feed...');
  };

  const handlePhoneSubmit = () => {
    playTap();
    const cleanPhone = manualPhone.replace(/\D/g, '');
    const matched = REGISTERED_MEMBERS.find(
      (m) =>
        m.phone.includes(cleanPhone) ||
        cleanPhone.includes(m.phone) ||
        m.membershipNumber.toLowerCase() === manualPhone.toLowerCase().trim()
    );

    if (matched) {
      handleVerifyMember(matched, 100);
    } else {
      const guestMember: MemberProfile = {
        id: `mem_${Date.now()}`,
        membershipNumber: `M${Math.floor(100000 + Math.random() * 900000)}`,
        name: 'VIP Member',
        tier: 'SILVER',
        discountRate: 0.10,
        rewardPoints: 200,
        phone: manualPhone,
        matchedConfidence: 100,
      };
      handleVerifyMember(guestMember, 100);
    }
  };

  const handleContinueAsGuest = () => {
    playTap();
    navigate('ORDER_TYPE');
  };

  return (
    <div className="w-full h-full flex flex-col bg-radial from-slate-900 via-[#0a0f1d] to-black text-white p-4 sm:p-8 select-none overflow-y-auto">
      {/* Top Header Banner */}
      <div className="text-center max-w-2xl mx-auto mb-4 shrink-0">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-400 text-amber-300 text-xs sm:text-sm font-extrabold mb-2 shadow-lg">
          <Crown className="w-4 h-4 text-amber-400" />
          <span>Aura AI Biometric Recognition</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
          VIP Member Check-In
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 font-medium mt-1">
          Scan your face or enter phone for <strong className="text-amber-400">20% VIP Member Discounts</strong>
        </p>
      </div>

      {/* Main Container */}
      <div className="flex-1 max-w-5xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left Col: Biometric Scanner / Phone / Directory (7 cols) */}
        <div className="lg:col-span-7 flex flex-col items-center">
          <div className="w-full max-w-md bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-3xl p-6 shadow-2xl flex flex-col items-center text-center relative overflow-hidden">
            {/* Tab Selector */}
            <div className="w-full flex bg-slate-950 p-1.5 rounded-2xl mb-4 border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setTabMode('FACE_ID');
                  if (scanState === 'NOT_FOUND') setScanState('SCANNING');
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-all ${
                  tabMode === 'FACE_ID'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <ScanFace className="w-4 h-4" />
                <span>AI Face Scanner</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setTabMode('PHONE');
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-all ${
                  tabMode === 'PHONE'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Phone className="w-4 h-4" />
                <span>Phone / ID</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  playTap();
                  setTabMode('DIRECTORY');
                }}
                className={`flex-1 py-2.5 rounded-xl text-xs sm:text-sm font-black flex items-center justify-center gap-1.5 transition-all ${
                  tabMode === 'DIRECTORY'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Directory</span>
              </button>
            </div>

            {/* TAB 1: LIVE FACE SCANNER (NO PHOTO SHOWN BEFORE AUTHENTICATION) */}
            {tabMode === 'FACE_ID' && (
              <>
                {/* Holographic Biometric Scanner Box */}
                <div className="relative w-64 h-64 sm:w-72 sm:h-72 rounded-3xl overflow-hidden bg-black border-2 border-amber-500/60 shadow-[0_0_30px_rgba(245,158,11,0.25)] flex items-center justify-center mb-3">
                  <video
                    ref={videoRef}
                    autoPlay
                    playsInline
                    muted
                    className="w-full h-full object-cover scale-x-[-1]"
                  />

                  {cameraError && (
                    <div className="absolute inset-0 bg-slate-950 flex flex-col items-center justify-center p-4 text-center">
                      <Camera className="w-12 h-12 text-slate-500 mb-2" />
                      <span className="text-xs text-slate-300 font-bold">Camera Access Restricted</span>
                      <span className="text-[11px] text-slate-400 mt-1">Please use Phone / Member ID login</span>
                    </div>
                  )}

                  {/* Laser Scan Bar Animation */}
                  {scanState === 'SCANNING' && (
                    <motion.div
                      animate={{ y: [-130, 130] }}
                      transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_15px_rgba(245,158,11,1)] z-10"
                    />
                  )}

                  {/* Biometric Invariant Reticle */}
                  {scanState === 'SCANNING' && (
                    <div className="absolute inset-4 border-2 border-dashed border-amber-400/60 rounded-3xl pointer-events-none flex flex-col items-center justify-between p-3 z-10">
                      <div className="flex justify-between w-full text-[10px] font-mono text-amber-300 bg-black/80 px-2 py-0.5 rounded border border-amber-400/30">
                        <span>CAMERA: {hasFaceInView ? 'LOCKED' : 'SEARCHING'}</span>
                        <span>CONFIDENCE: {liveConfidence}%</span>
                      </div>

                      <div className={`w-24 h-24 border-2 rounded-full flex items-center justify-center transition-all ${
                        hasFaceInView ? 'border-amber-400 bg-amber-400/10 scale-105 shadow-[0_0_20px_rgba(245,158,11,0.3)]' : 'border-slate-600'
                      }`}>
                        <ScanFace className={`w-12 h-12 ${hasFaceInView ? 'text-amber-400 animate-pulse' : 'text-slate-500'}`} />
                      </div>

                      <div className="text-[10px] font-mono text-amber-300 bg-black/90 px-2 py-1 rounded text-center truncate w-full border border-amber-400/30">
                        {telemetryText}
                      </div>
                    </div>
                  )}

                  {/* NOT FOUND State */}
                  <AnimatePresence>
                    {scanState === 'NOT_FOUND' && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0 }}
                        className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-5 text-center z-20"
                      >
                        <div className="w-14 h-14 rounded-full bg-rose-500/20 border border-rose-500 text-rose-500 flex items-center justify-center mb-2 shadow-[0_0_20px_rgba(244,63,94,0.4)]">
                          <XCircle className="w-8 h-8 stroke-[2.5]" />
                        </div>
                        <h3 className="text-lg font-black text-white">Member Not Found</h3>
                        <p className="text-xs text-slate-200 font-medium mt-1 leading-snug">
                          Face not recognized in VIP Member Database.
                        </p>

                        <div className="flex flex-col gap-2 w-full mt-4">
                          <button
                            type="button"
                            onClick={handleRetryScan}
                            className="kiosk-btn w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shadow-md"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Scan Again</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setTabMode('PHONE')}
                            className="kiosk-btn w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 border border-slate-700"
                          >
                            <Phone className="w-3.5 h-3.5 text-amber-400" />
                            <span>Search by Phone / ID</span>
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* VERIFIED State (ONLY HERE does the member's photo, name, and ID reveal!) */}
                  <AnimatePresence>
                    {scanState === 'VERIFIED' && scannedMember && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute inset-0 bg-slate-950/95 backdrop-blur-md flex flex-col items-center justify-center p-4 text-center z-20"
                      >
                        {scannedMember.avatarUrl ? (
                          <div className="relative mb-2">
                            <img
                              src={scannedMember.avatarUrl}
                              alt={scannedMember.name}
                              className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-400 shadow-[0_0_20px_rgba(52,211,153,0.8)]"
                            />
                            <div className="absolute -bottom-1 -right-1 w-6 h-6 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center shadow-md">
                              <CheckCircle2 className="w-4 h-4 stroke-[3]" />
                            </div>
                          </div>
                        ) : (
                          <motion.div
                            animate={{ scale: [1, 1.15, 1] }}
                            className="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mb-2 shadow-[0_0_25px_rgba(52,211,153,0.9)]"
                          >
                            <CheckCircle2 className="w-8 h-8 stroke-[2.5]" />
                          </motion.div>
                        )}

                        <div className="flex items-center gap-1.5 px-3 py-0.5 bg-amber-500/20 border border-amber-400 rounded-full mb-1">
                          <Crown className="w-3.5 h-3.5 text-amber-400" />
                          <span className="text-[11px] font-black uppercase tracking-wider text-amber-300">
                            {scannedMember.tier} VIP ({(scannedMember.discountRate * 100).toFixed(0)}% OFF)
                          </span>
                        </div>

                        <h3 className="text-xl font-black text-white">{scannedMember.name}</h3>

                        <div className="mt-1 flex items-center gap-2 text-xs font-mono text-slate-200">
                          <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                            ID: {scannedMember.membershipNumber}
                          </span>
                          <span className="bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                            📱 {scannedMember.phone}
                          </span>
                        </div>

                        <div className="mt-2 px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold text-xs rounded-full flex items-center gap-1">
                          <Zap className="w-3.5 h-3.5" />
                          <span>Biometric Match: {scannedMember.matchedConfidence || 99.4}%</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Live Confidence Matching Progress Bar */}
                <div className="w-full mb-3 bg-slate-950 p-2.5 rounded-2xl border border-slate-800">
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className="text-slate-300 font-bold">Biometric Match:</span>
                    <span className={`font-bold ${liveConfidence >= 60 ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {liveConfidence}% (Required: ≥60%)
                    </span>
                  </div>
                  <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full transition-all duration-300 ${
                        liveConfidence >= 60 ? 'bg-emerald-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${liveConfidence}%` }}
                    />
                  </div>
                </div>

                {/* Direct Demo Verification Button */}
                <button
                  type="button"
                  onClick={() => handleVerifyMember(arunMember, 99.4)}
                  className="kiosk-btn w-full py-2.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center gap-2 shadow-md"
                >
                  <Fingerprint className="w-3.5 h-3.5 text-amber-400" />
                  <span>Verify Registered Member (Demo)</span>
                </button>
              </>
            )}

            {/* TAB 2: PHONE / KEYPAD LOOKUP */}
            {tabMode === 'PHONE' && (
              <div className="w-full flex flex-col items-center">
                <div className="w-full bg-slate-950 p-3 rounded-2xl border border-slate-800 mb-3 text-center">
                  <span className="text-xs text-slate-300 font-bold block mb-1">Enter Phone or Membership #</span>
                  <span className="text-xl sm:text-2xl font-mono font-black text-amber-400 tracking-wider">
                    {manualPhone || '9876543210'}
                  </span>
                </div>

                <TouchKeypad
                  value={manualPhone}
                  onChange={setManualPhone}
                  maxLength={10}
                  onEnter={handlePhoneSubmit}
                />

                <div className="w-full flex gap-2 mt-3">
                  <button
                    type="button"
                    onClick={() => {
                      setManualPhone('9876543210');
                      playTap();
                    }}
                    className="kiosk-btn flex-1 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-amber-400 border border-slate-700"
                  >
                    Preset: 9876543210
                  </button>
                  <button
                    type="button"
                    onClick={handlePhoneSubmit}
                    disabled={manualPhone.length < 5}
                    className={`flex-1 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm flex items-center justify-center gap-1.5 shadow-lg transition-all ${
                      manualPhone.length >= 5
                        ? 'bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-amber-500/30'
                        : 'bg-slate-800 text-slate-500 opacity-50 cursor-not-allowed'
                    }`}
                  >
                    <UserCheck className="w-4 h-4" />
                    <span>Verify Member</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: VIP DIRECTORY */}
            {tabMode === 'DIRECTORY' && (
              <div className="w-full space-y-2.5 max-h-80 overflow-y-auto pr-1">
                <div className="text-xs text-slate-300 text-left font-bold mb-2">
                  Enrolled VIP Members ({REGISTERED_MEMBERS.length} Active):
                </div>
                {REGISTERED_MEMBERS.map((m) => (
                  <div
                    key={m.id}
                    onClick={() => handleVerifyMember(m, 99.4)}
                    className="p-2.5 rounded-2xl bg-slate-950 hover:bg-slate-800 border border-slate-800 flex items-center justify-between cursor-pointer transition-all text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <img
                        src={m.avatarUrl || '/assets/arun_vignesh.jpg'}
                        alt={m.name}
                        className="w-10 h-10 rounded-xl object-cover border border-amber-500/50"
                      />
                      <div>
                        <div className="text-xs font-extrabold text-white flex items-center gap-1">
                          <span>{m.name}</span>
                          <span className="text-[10px] text-amber-400">({m.tier})</span>
                        </div>
                        <div className="text-[11px] font-mono text-slate-400">
                          #{m.membershipNumber} • 📱 {m.phone}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-extrabold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-lg">
                      {(m.discountRate * 100).toFixed(0)}% OFF
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Right Col: VIP Member Benefits & Guest Flow (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-4">
          <div className="bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-3xl p-6 shadow-2xl">
            <h3 className="text-lg font-black text-white flex items-center gap-2 mb-4">
              <Crown className="w-5 h-5 text-amber-400" />
              <span>VIP Member Privileges</span>
            </h3>

            <div className="space-y-3.5">
              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                  <Percent className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Up to 20% Member Discount</h4>
                  <p className="text-xs text-slate-300 font-medium">
                    Platinum (20% OFF) or Gold (15% OFF) applied automatically to all menu items.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <Gift className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Loyalty Reward Points</h4>
                  <p className="text-xs text-slate-300 font-medium">
                    Points accrue to your member account on every order.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800">
                <div className="w-9 h-9 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">Auto-SMS Live Order Tracking</h4>
                  <p className="text-xs text-slate-300 font-medium">
                    Kitchen updates and pickup buzzer sent directly to your phone.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Continue as Guest Button */}
          <button
            type="button"
            onClick={handleContinueAsGuest}
            className="kiosk-btn w-full py-4 px-6 rounded-3xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-extrabold text-base flex items-center justify-between border border-slate-700 shadow-xl transition-all group"
          >
            <div className="flex items-center gap-3 text-left">
              <UserX className="w-5 h-5 text-slate-300 group-hover:text-white" />
              <div>
                <div className="font-extrabold text-white">Continue as Guest</div>
                <div className="text-xs text-slate-300">Order at standard menu prices</div>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-slate-300 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
          </button>
        </div>
      </div>
    </div>
  );
};
