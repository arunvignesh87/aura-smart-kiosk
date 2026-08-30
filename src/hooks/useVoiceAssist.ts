import { useState, useEffect, useRef, useCallback } from 'react';
import { useKiosk } from '../context/KioskContext';
import { useSound } from '../context/SoundContext';
import { PRODUCTS, CATEGORIES } from '../data/menuData';
import { ParsedVoiceIntent, VoiceState } from '../types/voice';
import { SelectedModifier, Product, PaymentMethod } from '../types/kiosk';

interface IWindow extends Window {
  SpeechRecognition?: any;
  webkitSpeechRecognition?: any;
}

export const useVoiceAssist = () => {
  const {
    currentScreen,
    navigate,
    setSelectedCategoryId,
    startCustomizing,
    addToCart,
    clearCart,
    resetKiosk,
    setSearchOpen,
    setOrderType,
    setPaymentMethod,
    cart,
    config,
    currentLanguage,
  } = useKiosk();

  const { playVoiceActivate, playAdd, playTap, playCheckout, playPaymentBeep } = useSound();

  const [isMicActive, setIsMicActive] = useState<boolean>(false);
  const [voiceState, setVoiceState] = useState<VoiceState>('IDLE');
  const [liveTranscript, setLiveTranscript] = useState<string>('');
  const [lastActionText, setLastActionText] = useState<string | null>(null);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [isSupported, setIsSupported] = useState<boolean>(true);
  const [micPermissionError, setMicPermissionError] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);
  const isSpeakingRef = useRef<boolean>(false);
  const isMicActiveRef = useRef<boolean>(false);
  const isMountedRef = useRef<boolean>(true);
  const currentScreenRef = useRef<string>(currentScreen);
  const cartRef = useRef<any[]>(cart);

  isMicActiveRef.current = isMicActive;
  currentScreenRef.current = currentScreen;
  cartRef.current = cart;

  // Load natural female voices
  useEffect(() => {
    isMountedRef.current = true;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const updateVoices = () => {
        const voices = window.speechSynthesis.getVoices();
        setAvailableVoices(voices);
      };
      updateVoices();
      window.speechSynthesis.onvoiceschanged = updateVoices;
    }
    return () => {
      isMountedRef.current = false;
      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }
    };
  }, []);

  const getBestFemaleVoice = useCallback(
    (lang: string): SpeechSynthesisVoice | null => {
      if (availableVoices.length === 0) return null;

      const langPrefix = lang.split('-')[0].toLowerCase();
      const langVoices = availableVoices.filter((v: SpeechSynthesisVoice) =>
        v.lang.toLowerCase().startsWith(langPrefix)
      );

      const preferredFemaleNames = [
        'samantha',
        'karen',
        'victoria',
        'tessa',
        'moira',
        'fiona',
        'serena',
        'ava',
        'allison',
        'susan',
        'jenny',
        'aria',
        'zira',
        'monica',
        'paulina',
        'amelie',
        'audrey',
        'kyoko',
        'female',
        'natural',
        'google us english',
        'google uk english female',
      ];

      for (const name of preferredFemaleNames) {
        const match = langVoices.find((v: SpeechSynthesisVoice) => v.name.toLowerCase().includes(name));
        if (match) return match;
      }

      const genericFemale = langVoices.find(
        (v: SpeechSynthesisVoice) =>
          v.name.toLowerCase().includes('female') ||
          v.name.toLowerCase().includes('woman')
      );
      if (genericFemale) return genericFemale;

      if (langVoices.length > 0) return langVoices[0];
      return availableVoices[0] || null;
    },
    [availableVoices]
  );

  const speakFeedback = useCallback(
    (text: string) => {
      if (!window.speechSynthesis || !config.soundEffectsEnabled) return;
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);

        let targetLang = 'en-US';
        if (currentLanguage === 'es') targetLang = 'es-ES';
        else if (currentLanguage === 'fr') targetLang = 'fr-FR';
        else if (currentLanguage === 'ja') targetLang = 'ja-JP';

        utterance.lang = targetLang;

        const femaleVoice = getBestFemaleVoice(targetLang);
        if (femaleVoice) {
          utterance.voice = femaleVoice;
        }

        utterance.pitch = 1.18;
        utterance.rate = 1.0;
        utterance.volume = 0.95;

        utterance.onstart = () => {
          isSpeakingRef.current = true;
          setVoiceState('SPEAKING');
        };
        utterance.onend = () => {
          isSpeakingRef.current = false;
          if (isMountedRef.current) {
            setVoiceState(isMicActiveRef.current ? 'LISTENING' : 'IDLE');
          }
        };
        utterance.onerror = () => {
          isSpeakingRef.current = false;
          if (isMountedRef.current) {
            setVoiceState(isMicActiveRef.current ? 'LISTENING' : 'IDLE');
          }
        };

        window.speechSynthesis.speak(utterance);
      } catch (e) {
        console.warn('Speech synthesis error', e);
      }
    },
    [currentLanguage, config.soundEffectsEnabled, getBestFemaleVoice]
  );

  const parseVoiceInput = useCallback(
    (rawText: string): ParsedVoiceIntent => {
      let cleanText = rawText
        .replace(/^(hey|hi|ok|okay|hello|please)?\s*(aura|ora|laura|order|assistant)\b/gi, '')
        .replace(/^(i would like|i want|give me|can i get|add a|add an|add|order a|order an|order)\b/gi, '')
        .trim();

      const lower = (cleanText || rawText).toLowerCase().trim();

      // If user ONLY said "Hey Aura" / "Hello"
      if (!lower || lower === 'hey' || lower === 'hi' || lower === 'hello' || lower === 'aura') {
        return {
          type: 'HELP',
          rawTranscript: rawText,
          confidence: 0.99,
          spokenFeedback: 'Hi! I am Aura. What would you like to order?',
        };
      }

      // 1. Checkout / Pay / Continue / Next
      if (
        lower.includes('checkout') ||
        lower.includes('check out') ||
        lower.includes('pay') ||
        lower.includes('payment') ||
        lower.includes('finish order') ||
        lower.includes('place order') ||
        lower.includes('complete order') ||
        lower.includes('pagar') ||
        lower.includes('payer') ||
        lower.includes('会計')
      ) {
        return {
          type: 'CHECKOUT',
          rawTranscript: rawText,
          confidence: 0.95,
          spokenFeedback: 'Proceeding with checkout.',
        };
      }

      // 2. View Cart / Tray
      if (
        lower.includes('cart') ||
        lower.includes('tray') ||
        lower.includes('bag') ||
        lower.includes('view') ||
        lower.includes('ver') ||
        lower.includes('panier') ||
        lower.includes('カート')
      ) {
        return {
          type: 'VIEW_CART',
          rawTranscript: rawText,
          confidence: 0.95,
          spokenFeedback: 'Opening your cart review.',
        };
      }

      // 3. Payment Method Choice (Apple Pay, Card, Cash, Google Pay)
      if (lower.includes('apple pay') || lower.includes('apple')) {
        return {
          type: 'SET_ORDER_TYPE', // Re-used for payment dispatch
          rawTranscript: rawText,
          confidence: 0.95,
          spokenFeedback: 'Paying with Apple Pay.',
        };
      }

      if (lower.includes('credit card') || lower.includes('debit') || lower.includes('card') || lower.includes('tarjeta') || lower.includes('carte')) {
        return {
          type: 'SET_ORDER_TYPE',
          rawTranscript: rawText,
          confidence: 0.95,
          spokenFeedback: 'Paying with Card.',
        };
      }

      if (lower.includes('cash') || lower.includes('efectivo') || lower.includes('espèces') || lower.includes('現金')) {
        return {
          type: 'SET_ORDER_TYPE',
          rawTranscript: rawText,
          confidence: 0.95,
          spokenFeedback: 'Paying with cash at the counter.',
        };
      }

      // 4. Order Type (Dine In / Take Out)
      if (
        lower.includes('dine in') ||
        lower.includes('dine-in') ||
        lower.includes('eat here') ||
        lower.includes('table') ||
        lower.includes('comer aquí') ||
        lower.includes('sur place') ||
        lower.includes('店内')
      ) {
        return {
          type: 'SET_ORDER_TYPE',
          orderTypeMatch: 'DINE_IN',
          rawTranscript: rawText,
          confidence: 0.9,
          spokenFeedback: 'Setting your order for Dine In.',
        };
      }

      if (
        lower.includes('take out') ||
        lower.includes('takeout') ||
        lower.includes('takeaway') ||
        lower.includes('to go') ||
        lower.includes('pickup') ||
        lower.includes('para llevar') ||
        lower.includes('emporter') ||
        lower.includes('持ち帰り')
      ) {
        return {
          type: 'SET_ORDER_TYPE',
          orderTypeMatch: 'TAKE_OUT',
          rawTranscript: rawText,
          confidence: 0.9,
          spokenFeedback: 'Setting your order for Take Out.',
        };
      }

      // 5. Clear Cart / Start Over
      if (
        lower.includes('clear') ||
        lower.includes('empty') ||
        lower.includes('start over') ||
        lower.includes('reset') ||
        lower.includes('cancel') ||
        lower.includes('reiniciar') ||
        lower.includes('最初から')
      ) {
        return {
          type: 'START_OVER',
          rawTranscript: rawText,
          confidence: 0.9,
          spokenFeedback: 'Resetting the kiosk for you.',
        };
      }

      // 6. Back
      if (
        lower.includes('go back') ||
        lower.includes('back') ||
        lower.includes('atrás') ||
        lower.includes('retour') ||
        lower.includes('戻る')
      ) {
        return {
          type: 'GO_BACK',
          rawTranscript: rawText,
          confidence: 0.85,
          spokenFeedback: 'Going back.',
        };
      }

      // 7. Category Navigation
      for (const cat of CATEGORIES) {
        const catNameLower = cat.name.toLowerCase();
        const catIdLower = cat.id.toLowerCase();
        if (
          lower.includes(catNameLower) ||
          lower.includes(catIdLower) ||
          (cat.id === 'burgers' && (lower.includes('burger') || lower.includes('burgers') || lower.includes('hamburguesa'))) ||
          (cat.id === 'sandwiches' && (lower.includes('sandwich') || lower.includes('sandwiches') || lower.includes('sándwich'))) ||
          (cat.id === 'drinks' && (lower.includes('drink') || lower.includes('drinks') || lower.includes('beverage') || lower.includes('bebida'))) ||
          (cat.id === 'pizza' && (lower.includes('pizza') || lower.includes('flatbread'))) ||
          (cat.id === 'desserts' && (lower.includes('dessert') || lower.includes('desserts') || lower.includes('sweet') || lower.includes('postre'))) ||
          (cat.id === 'sides' && (lower.includes('side') || lower.includes('sides') || lower.includes('fries') || lower.includes('papas'))) ||
          (cat.id === 'breakfast' && (lower.includes('breakfast') || lower.includes('desayuno') || lower.includes('朝食')))
        ) {
          return {
            type: 'NAVIGATE_CATEGORY',
            categoryMatch: { id: cat.id, name: cat.name },
            rawTranscript: rawText,
            confidence: 0.88,
            spokenFeedback: `Showing our ${cat.name}.`,
          };
        }
      }

      // 8. Customize command
      if (lower.includes('customize') || lower.includes('customise') || lower.includes('personalizar')) {
        let matchedProduct: Product | undefined = undefined;
        for (const prod of PRODUCTS) {
          if (lower.includes(prod.name.toLowerCase())) {
            matchedProduct = prod;
            break;
          }
        }
        if (!matchedProduct) {
          matchedProduct = PRODUCTS[0];
        }
        return {
          type: 'CUSTOMIZE_ITEM',
          productMatch: { id: matchedProduct.id, name: matchedProduct.name },
          rawTranscript: rawText,
          confidence: 0.9,
          spokenFeedback: `Opening customization for ${matchedProduct.name}.`,
        };
      }

      // 9. Match Products
      let matchedProduct: Product | undefined = undefined;
      for (const prod of PRODUCTS) {
        const prodNameLower = prod.name.toLowerCase();
        if (lower.includes(prodNameLower)) {
          matchedProduct = prod;
          break;
        }
      }

      if (!matchedProduct) {
        if (lower.includes('chicken sandwich') || (lower.includes('chicken') && !lower.includes('burger') && !lower.includes('tender'))) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 's1');
        } else if (lower.includes('truffle burger') || lower.includes('truffle bacon') || (lower.includes('burger') && lower.includes('bacon'))) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'b1');
        } else if (lower.includes('smash') || lower.includes('cheeseburger') || lower.includes('classic burger') || lower.includes('burger')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'b2');
        } else if (lower.includes('hot honey') || lower.includes('spicy chicken') || lower.includes('chicken burger')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'b3');
        } else if (lower.includes('turkey') || lower.includes('club')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 's2');
        } else if (lower.includes('grilled cheese') || lower.includes('cheese melt') || lower.includes('melt')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 's3');
        } else if (lower.includes('truffle fries') || lower.includes('parmesan fries') || lower.includes('fries') || lower.includes('chips')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'sd1');
        } else if (lower.includes('sweet potato')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'sd2');
        } else if (lower.includes('onion ring') || lower.includes('rings')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'sd3');
        } else if (lower.includes('salad') || lower.includes('garden salad')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'sd4');
        } else if (lower.includes('lemonade') || lower.includes('berry lemonade')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'dr1');
        } else if (lower.includes('cold brew') || lower.includes('coffee') || lower.includes('nitro')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'dr2');
        } else if (lower.includes('tea') || lower.includes('green tea')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'dr3');
        } else if (lower.includes('coke') || lower.includes('soda') || lower.includes('cola')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'dr4');
        } else if (lower.includes('orange juice') || lower.includes('juice')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'dr5');
        } else if (lower.includes('chocolate cake') || lower.includes('lava cake') || lower.includes('cake')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'ds1');
        } else if (lower.includes('churro') || lower.includes('churros')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'ds2');
        } else if (lower.includes('ice cream') || lower.includes('gelato') || lower.includes('vanilla')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'ds3');
        } else if (lower.includes('pancake') || lower.includes('pancakes')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'bf3');
        } else if (lower.includes('hashbrown') || lower.includes('hash brown') || lower.includes('hashbrowns')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'bf4');
        } else if (lower.includes('margherita') || lower.includes('pepperoni') || lower.includes('pizza')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'p1');
        } else if (lower.includes('tender') || lower.includes('tenders') || lower.includes('nugget')) {
          matchedProduct = PRODUCTS.find((p: Product) => p.id === 'k2');
        }
      }

      if (matchedProduct) {
        const matchedModifiers: string[] = [];
        if (lower.includes('extra bacon') || lower.includes('with bacon') || lower.includes('bacon')) matchedModifiers.push('extra_bacon');
        if (lower.includes('extra cheese') || lower.includes('with cheese') || lower.includes('cheese')) matchedModifiers.push('extra_cheese');
        if (lower.includes('extra patty') || lower.includes('double patty')) matchedModifiers.push('extra_patty');
        if (lower.includes('no tomato') || lower.includes('without tomato')) matchedModifiers.push('no_tomato');
        if (lower.includes('no onion') || lower.includes('without onion')) matchedModifiers.push('no_onion');
        if (lower.includes('no pickle') || lower.includes('without pickle') || lower.includes('no pickles')) matchedModifiers.push('no_pickles');
        if (lower.includes('no mayo') || lower.includes('without mayo')) matchedModifiers.push('no_mayo');
        if (lower.includes('gluten free') || lower.includes('gf bun')) matchedModifiers.push('bun_gf');

        return {
          type: 'ADD_ITEM',
          productMatch: { id: matchedProduct.id, name: matchedProduct.name },
          modifierMatches: matchedModifiers,
          rawTranscript: rawText,
          confidence: 0.92,
          spokenFeedback: `Added ${matchedProduct.name} to your tray.`,
        };
      }

      // 10. General Search
      if (lower.includes('search') || lower.includes('find') || lower.includes('look for')) {
        const query = lower.replace(/search|find|look for|for/g, '').trim();
        return {
          type: 'SEARCH',
          searchQuery: query,
          rawTranscript: rawText,
          confidence: 0.8,
          spokenFeedback: `Searching for ${query}.`,
        };
      }

      return {
        type: 'UNKNOWN',
        rawTranscript: rawText,
        confidence: 0.3,
        spokenFeedback: "I can help you add burgers, sandwiches, drinks, or checkout. What would you like?",
      };
    },
    []
  );

  // Execute Intent with Full Pipeline Awareness
  const executeIntent = useCallback(
    (intent: ParsedVoiceIntent) => {
      setLastActionText(intent.spokenFeedback);
      speakFeedback(intent.spokenFeedback);

      const screen = currentScreenRef.current;
      const currentCart = cartRef.current;

      switch (intent.type) {
        case 'ADD_ITEM': {
          if (intent.productMatch) {
            const product = PRODUCTS.find((p: Product) => p.id === intent.productMatch?.id);
            if (product) {
              const selectedMods: SelectedModifier[] = [];
              if (intent.modifierMatches && product.modifierGroups) {
                for (const modId of intent.modifierMatches) {
                  for (const group of product.modifierGroups) {
                    const opt = group.options.find((o) => o.id === modId);
                    if (opt) {
                      selectedMods.push({
                        groupId: group.id,
                        groupTitle: group.title,
                        optionId: opt.id,
                        optionName: opt.name,
                        price: opt.price,
                        isRemoval: group.type === 'REMOVAL',
                      });
                    }
                  }
                }
              }
              addToCart(product, selectedMods, 1);
              playAdd();
            }
          }
          break;
        }

        case 'CUSTOMIZE_ITEM': {
          if (intent.productMatch) {
            const product = PRODUCTS.find((p: Product) => p.id === intent.productMatch?.id);
            if (product) {
              startCustomizing(product);
              playTap();
            }
          }
          break;
        }

        case 'NAVIGATE_CATEGORY': {
          if (intent.categoryMatch) {
            setSelectedCategoryId(intent.categoryMatch.id);
            navigate('PRODUCTS');
            playTap();
          }
          break;
        }

        case 'VIEW_CART': {
          navigate('CART');
          playTap();
          break;
        }

        case 'CHECKOUT': {
          // Flow-aware progression:
          playCheckout();
          if (screen === 'CART') {
            if (config.phoneCollectionEnabled) {
              navigate('PHONE_OPT_IN');
            } else {
              navigate('ORDER_TYPE');
            }
          } else if (screen === 'PHONE_OPT_IN') {
            navigate('ORDER_TYPE');
          } else if (screen === 'PHONE_INPUT') {
            navigate('ORDER_TYPE');
          } else if (screen === 'ORDER_TYPE') {
            navigate('ORDER_CONFIRM');
          } else if (screen === 'ORDER_CONFIRM') {
            navigate('PAYMENT');
          } else if (screen === 'PAYMENT') {
            navigate('PAYMENT_PROCESSING');
          } else {
            // If on products or customize screen
            if (currentCart.length > 0) {
              navigate('CART');
            } else {
              // Add a default item if empty
              const burger = PRODUCTS[0];
              addToCart(burger, [], 1);
              navigate('CART');
            }
          }
          break;
        }

        case 'SET_ORDER_TYPE': {
          // Check payment or dining type
          const raw = intent.rawTranscript.toLowerCase();
          if (raw.includes('apple pay')) {
            playPaymentBeep();
            setPaymentMethod('APPLE_PAY');
            navigate('PAYMENT_PROCESSING');
          } else if (raw.includes('card')) {
            playPaymentBeep();
            setPaymentMethod('CREDIT_CARD');
            navigate('PAYMENT_PROCESSING');
          } else if (raw.includes('cash')) {
            playPaymentBeep();
            setPaymentMethod('CASH');
            navigate('PAYMENT_PROCESSING');
          } else if (intent.orderTypeMatch) {
            playTap();
            setOrderType(intent.orderTypeMatch);
            if (screen === 'ORDER_TYPE') {
              navigate('ORDER_CONFIRM');
            } else {
              navigate('PRODUCTS');
            }
          }
          break;
        }

        case 'CLEAR_CART': {
          clearCart();
          playTap();
          break;
        }

        case 'START_OVER': {
          resetKiosk(true);
          playTap();
          break;
        }

        case 'SEARCH': {
          setSearchOpen(true);
          playTap();
          break;
        }

        default:
          break;
      }
    },
    [
      speakFeedback,
      addToCart,
      startCustomizing,
      playAdd,
      playTap,
      playCheckout,
      playPaymentBeep,
      setSelectedCategoryId,
      navigate,
      setOrderType,
      setPaymentMethod,
      clearCart,
      resetKiosk,
      setSearchOpen,
      config.phoneCollectionEnabled,
    ]
  );

  // Start continuous listening triggered by user click
  const startListening = useCallback(async () => {
    setMicPermissionError(null);
    const win = window as IWindow;
    const SpeechRecognitionClass = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (!SpeechRecognitionClass) {
      setIsSupported(false);
      return;
    }

    try {
      if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        try {
          const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
          stream.getTracks().forEach((t) => t.stop());
        } catch (mediaErr) {
          console.warn('Microphone permission error:', mediaErr);
        }
      }

      if (recognitionRef.current) {
        try {
          recognitionRef.current.abort();
        } catch (e) {}
      }

      const recognition = new SpeechRecognitionClass();
      recognition.continuous = true;
      recognition.interimResults = true;

      if (currentLanguage === 'es') recognition.lang = 'es-ES';
      else if (currentLanguage === 'fr') recognition.lang = 'fr-FR';
      else if (currentLanguage === 'ja') recognition.lang = 'ja-JP';
      else recognition.lang = 'en-US';

      recognition.onstart = () => {
        if (isMountedRef.current) {
          setIsMicActive(true);
          setVoiceState('LISTENING');
          playVoiceActivate();
        }
      };

      recognition.onresult = (event: any) => {
        if (isSpeakingRef.current) return;

        let currentText = '';
        for (let i = event.resultIndex; i < event.results.length; ++i) {
          currentText += event.results[i][0].transcript;
        }

        if (isMountedRef.current && currentText.trim()) {
          setLiveTranscript(currentText.trim());
        }

        const lastResult = event.results[event.results.length - 1];
        if (lastResult.isFinal) {
          const finalText = currentText.trim();
          if (finalText.length > 1) {
            setVoiceState('PROCESSING');
            const intent = parseVoiceInput(finalText);
            executeIntent(intent);
            setTimeout(() => {
              if (isMountedRef.current) setLiveTranscript('');
            }, 3000);
          }
        }
      };

      recognition.onerror = (event: any) => {
        if (event.error === 'not-allowed') {
          setMicPermissionError('Microphone access is blocked. Please allow microphone in the browser address bar.');
          setIsMicActive(false);
          setVoiceState('IDLE');
        } else if (event.error !== 'no-speech' && event.error !== 'aborted') {
          console.warn('SpeechRecognition error:', event.error);
        }
      };

      recognition.onend = () => {
        if (isMountedRef.current && isMicActiveRef.current) {
          setTimeout(() => {
            try {
              recognition.start();
            } catch (e) {}
          }, 200);
        } else if (isMountedRef.current) {
          setVoiceState('IDLE');
        }
      };

      recognition.start();
      recognitionRef.current = recognition;
      setIsMicActive(true);
      setVoiceState('LISTENING');
    } catch (err: any) {
      console.warn('Recognition start exception', err);
      setMicPermissionError('Could not start microphone.');
    }
  }, [currentLanguage, parseVoiceInput, executeIntent, playVoiceActivate]);

  const stopListening = useCallback(() => {
    setIsMicActive(false);
    setVoiceState('IDLE');
    setLiveTranscript('');
    if (recognitionRef.current) {
      try {
        recognitionRef.current.abort();
      } catch (e) {}
    }
  }, []);

  const toggleMic = useCallback(() => {
    playTap();
    if (isMicActive) {
      stopListening();
    } else {
      startListening();
      speakFeedback('Aura voice ordering active. What would you like to order?');
    }
  }, [isMicActive, playTap, startListening, stopListening, speakFeedback]);

  const simulateVoiceCommand = useCallback(
    (commandText: string) => {
      setLiveTranscript(commandText);
      setVoiceState('PROCESSING');
      setTimeout(() => {
        const intent = parseVoiceInput(commandText);
        executeIntent(intent);
      }, 250);
    },
    [parseVoiceInput, executeIntent]
  );

  return {
    isMicActive,
    voiceState,
    liveTranscript,
    lastActionText,
    isSupported,
    micPermissionError,
    toggleMic,
    startListening,
    stopListening,
    simulateVoiceCommand,
    speakFeedback,
  };
};
