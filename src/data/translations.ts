export interface TranslationSchema {
  welcome: {
    title: string;
    subtitle: string;
    tapToStart: string;
    dineIn: string;
    dineInDesc: string;
    takeOut: string;
    takeOutDesc: string;
    language: string;
    accessibility: string;
    voiceOrder: string;
    voiceOrderDesc: string;
  };
  common: {
    back: string;
    cancel: string;
    cancelOrder: string;
    continue: string;
    checkout: string;
    addMore: string;
    addToCart: string;
    customize: string;
    edit: string;
    remove: string;
    subtotal: string;
    tax: string;
    total: string;
    popular: string;
    chefSpecial: string;
    cal: string;
    qty: string;
    mins: string;
    search: string;
    searchPlaceholder: string;
    clear: string;
    done: string;
    items: string;
    free: string;
  };
  orderType: {
    title: string;
    subtitle: string;
    takeOutTitle: string;
    takeOutDesc: string;
    dineInTitle: string;
    dineInDesc: string;
    enterTable: string;
    tablePrompt: string;
    tableNumber: string;
  };
  phone: {
    optInTitle: string;
    optInDesc: string;
    optInSubtitle: string;
    yesTextMe: string;
    noThanks: string;
    inputTitle: string;
    inputDesc: string;
    skip: string;
    sendSmsConsent: string;
    confirmNumber: string;
    isCorrect: string;
    yesContinue: string;
    changeNumber: string;
  };
  customizer: {
    title: string;
    basePrice: string;
    itemTotal: string;
    selectUpTo: string;
    required: string;
    specialNotes: string;
    specialNotesPlaceholder: string;
    updateItem: string;
  };
  cart: {
    yourOrder: string;
    emptyCartTitle: string;
    emptyCartDesc: string;
    startOrdering: string;
    upsellTitle: string;
    keepMyOrder: string;
    confirmCancelModalTitle: string;
    confirmCancelModalDesc: string;
  };
  confirm: {
    title: string;
    subtitle: string;
    reviewDetails: string;
    orderType: string;
    table: string;
    phone: string;
    confirmAndPay: string;
  };
  payment: {
    title: string;
    subtitle: string;
    totalDue: string;
    creditCard: string;
    creditCardDesc: string;
    applePay: string;
    applePayDesc: string;
    googlePay: string;
    googlePayDesc: string;
    giftCard: string;
    giftCardDesc: string;
    cash: string;
    cashDesc: string;
    processing: string;
    authorizing: string;
    insertCard: string;
    holdNearReader: string;
    approved: string;
  };
  success: {
    thankYou: string;
    orderReceived: string;
    orderNumber: string;
    estimatedTime: string;
    textAlertSent: string;
    printReceipt: string;
    emailReceipt: string;
    smsReceipt: string;
    receiptSent: string;
    viewLiveStatus: string;
    orderReady: string;
    pickupCounter: string;
    startNewOrder: string;
  };
  status: {
    liveKitchenTitle: string;
    step1: string;
    step1Desc: string;
    step2: string;
    step2Desc: string;
    step3: string;
    step3Desc: string;
    step4: string;
    step4Desc: string;
    smsPreviewTitle: string;
    smsReceivedNow: string;
  };
  a11y: {
    title: string;
    largeText: string;
    highContrast: string;
    reducedMotion: string;
    soundVolume: string;
    screenReader: string;
    close: string;
  };
  voice: {
    listening: string;
    speakNow: string;
    trySaying: string;
    commandExamples: string[];
    micActive: string;
    close: string;
  };
}

export const translations: Record<string, TranslationSchema> = {
  en: {
    welcome: {
      title: 'Welcome to Aura Bistro',
      subtitle: 'Build your meal your way • Touch or Voice',
      tapToStart: 'Tap Anywhere to Start',
      dineIn: 'Dine In',
      dineInDesc: 'Table service & enjoy here',
      takeOut: 'Take Out',
      takeOutDesc: 'Packaged for pickup',
      language: 'Language',
      accessibility: 'Accessibility',
      voiceOrder: 'Voice Order',
      voiceOrderDesc: 'Speak naturally to order',
    },
    common: {
      back: 'Back',
      cancel: 'Cancel',
      cancelOrder: 'Cancel Order',
      continue: 'Continue',
      checkout: 'Checkout',
      addMore: 'Add More Items',
      addToCart: 'Add to Order',
      customize: 'Customize',
      edit: 'Edit',
      remove: 'Remove',
      subtotal: 'Subtotal',
      tax: 'Estimated Tax',
      total: 'Total',
      popular: 'Popular',
      chefSpecial: "Chef's Special",
      cal: 'cal',
      qty: 'Qty',
      mins: 'mins',
      search: 'Search Menu',
      searchPlaceholder: 'Search burgers, fries, drinks...',
      clear: 'Clear',
      done: 'Done',
      items: 'items',
      free: 'FREE',
    },
    orderType: {
      title: 'How would you like your order?',
      subtitle: 'Please select where you would like to enjoy your food',
      takeOutTitle: 'Take Out',
      takeOutDesc: 'Quick pickup at the counter in to-go packaging',
      dineInTitle: 'Dine In',
      dineInDesc: 'Take a seat, we will deliver it to your table',
      enterTable: 'Enter Your Table Number',
      tablePrompt: 'Please enter the number located on your table stand',
      tableNumber: 'Table #',
    },
    phone: {
      optInTitle: 'Get SMS Alerts When Ready?',
      optInDesc: 'We will send a single text notification the moment your meal is ready at the pickup counter.',
      optInSubtitle: 'No app download or account required.',
      yesTextMe: 'Yes, Send Me a Text',
      noThanks: 'No, Continue on Screen',
      inputTitle: 'Enter Your Mobile Number',
      inputDesc: 'We will text order updates and pickup alerts to this number.',
      skip: 'Skip for now',
      sendSmsConsent: 'I agree to receive one-time SMS order status updates.',
      confirmNumber: 'Confirm Your Number',
      isCorrect: 'Is this phone number correct?',
      yesContinue: 'Yes, Looks Good',
      changeNumber: 'Edit Number',
    },
    customizer: {
      title: 'Customize Your Item',
      basePrice: 'Base Price',
      itemTotal: 'Item Total',
      selectUpTo: 'Select up to',
      required: 'Required',
      specialNotes: 'Special Kitchen Requests',
      specialNotesPlaceholder: 'e.g. Extra napkins, dressing on side...',
      updateItem: 'Update Item',
    },
    cart: {
      yourOrder: 'Your Order Review',
      emptyCartTitle: 'Your Tray is Empty',
      emptyCartDesc: 'Browse our gourmet menu and add your favorite dishes.',
      startOrdering: 'Explore Menu',
      upsellTitle: 'Frequently Paired Together',
      keepMyOrder: 'Keep My Order',
      confirmCancelModalTitle: 'Cancel This Entire Order?',
      confirmCancelModalDesc: 'All items currently in your tray will be removed and the kiosk will reset to the welcome screen.',
    },
    confirm: {
      title: 'Please Confirm Your Order',
      subtitle: 'Review your meal details before proceeding to payment',
      reviewDetails: 'Order Summary',
      orderType: 'Order Type',
      table: 'Table',
      phone: 'SMS Alert Number',
      confirmAndPay: 'Confirm & Proceed to Payment',
    },
    payment: {
      title: 'Select Payment Method',
      subtitle: 'Touch your preferred contactless or card payment method',
      totalDue: 'Total Amount Due',
      creditCard: 'Credit / Debit Card',
      creditCardDesc: 'Insert chip, tap or swipe',
      applePay: 'Apple Pay',
      applePayDesc: 'Hold iPhone or Apple Watch near reader',
      googlePay: 'Google Pay',
      googlePayDesc: 'Tap NFC enabled Android device',
      giftCard: 'Gift Card / Voucher',
      giftCardDesc: 'Scan barcode or swipe card',
      cash: 'Pay Cash at Counter',
      cashDesc: 'Print ticket and pay cashier directly',
      processing: 'Processing Payment...',
      authorizing: 'Contacting card issuer...',
      insertCard: 'Please tap or insert card into the terminal below',
      holdNearReader: 'Hold near contactless reader...',
      approved: 'Payment Approved!',
    },
    success: {
      thankYou: 'Thank You for Your Order!',
      orderReceived: 'Your order has been sent directly to our kitchen.',
      orderNumber: 'Order Number',
      estimatedTime: 'Estimated Time',
      textAlertSent: 'We will send an SMS to your phone as soon as your tray is ready.',
      printReceipt: 'Print Receipt',
      emailReceipt: 'Email Receipt',
      smsReceipt: 'Text Receipt',
      receiptSent: 'Receipt sent successfully!',
      viewLiveStatus: 'Track Kitchen Status',
      orderReady: 'Your Order is Ready!',
      pickupCounter: 'Please collect your tray at Pickup Station A',
      startNewOrder: 'Finish / Start Next Order',
    },
    status: {
      liveKitchenTitle: 'Live Kitchen Tracker',
      step1: 'Order Received',
      step1Desc: 'Order ticket printed in kitchen',
      step2: 'Cooking & Grilling',
      step2Desc: 'Fresh ingredients on the grill',
      step3: 'Plating & Quality Check',
      step3Desc: 'Garnishing and boxing items',
      step4: 'Ready for Pickup',
      step4Desc: 'Please collect at the counter',
      smsPreviewTitle: 'Simulated Customer Phone',
      smsReceivedNow: 'Just now • SMS Alert',
    },
    a11y: {
      title: 'Accessibility Options',
      largeText: 'Large Text Mode',
      highContrast: 'High Contrast Mode',
      reducedMotion: 'Reduced Motion (No Animations)',
      soundVolume: 'Kiosk Audio Feedback',
      screenReader: 'Screen Reader Spoken Descriptions',
      close: 'Save & Close',
    },
    voice: {
      listening: 'Listening to your voice...',
      speakNow: 'Speak naturally into the kiosk microphone',
      trySaying: 'Try saying:',
      commandExamples: [
        '"Add a Truffle Burger with extra bacon"',
        '"I want a Crispy Chicken Sandwich"',
        '"Show me drinks"',
        '"Show my cart"',
        '"Checkout my order"',
        '"Dine in"',
      ],
      micActive: 'Voice Assist Active',
      close: 'Close Voice Assistant',
    },
  },
  es: {
    welcome: {
      title: 'Bienvenido a Aura Bistro',
      subtitle: 'Crea tu orden a tu gusto • Táctil o Voz',
      tapToStart: 'Toca en Cualquier Lugar para Iniciar',
      dineIn: 'Comer Aquí',
      dineInDesc: 'Servicio a la mesa',
      takeOut: 'Para Llevar',
      takeOutDesc: 'Empacado para recoger',
      language: 'Idioma',
      accessibility: 'Accesibilidad',
      voiceOrder: 'Orden por Voz',
      voiceOrderDesc: 'Habla para ordenar',
    },
    common: {
      back: 'Atrás',
      cancel: 'Cancelar',
      cancelOrder: 'Cancelar Orden',
      continue: 'Continuar',
      checkout: 'Pagar',
      addMore: 'Agregar Más',
      addToCart: 'Agregar a la Orden',
      customize: 'Personalizar',
      edit: 'Editar',
      remove: 'Eliminar',
      subtotal: 'Subtotal',
      tax: 'Impuesto',
      total: 'Total',
      popular: 'Popular',
      chefSpecial: 'Especial del Chef',
      cal: 'cal',
      qty: 'Cant',
      mins: 'mins',
      search: 'Buscar Menú',
      searchPlaceholder: 'Buscar hamburguesas, papas, bebidas...',
      clear: 'Limpiar',
      done: 'Listo',
      items: 'artículos',
      free: 'GRATIS',
    },
    orderType: {
      title: '¿Cómo deseas tu orden?',
      subtitle: 'Selecciona dónde disfrutarás tu comida',
      takeOutTitle: 'Para Llevar',
      takeOutDesc: 'Recogida rápida en el mostrador',
      dineInTitle: 'Comer Aquí',
      dineInDesc: 'Toma asiento, lo llevaremos a tu mesa',
      enterTable: 'Ingresa el Número de Mesa',
      tablePrompt: 'Ingresa el número que se encuentra en tu mesa',
      tableNumber: 'Mesa #',
    },
    phone: {
      optInTitle: '¿Recibir Alerta por SMS?',
      optInDesc: 'Te enviaremos un mensaje de texto cuando tu comida esté lista.',
      optInSubtitle: 'Sin necesidad de descargar apps.',
      yesTextMe: 'Sí, Envíame un SMS',
      noThanks: 'No, Continuar en Pantalla',
      inputTitle: 'Ingresa tu Número Móvil',
      inputDesc: 'Enviaremos las actualizaciones de tu pedido a este número.',
      skip: 'Omitir por ahora',
      sendSmsConsent: 'Acepto recibir actualizaciones de mi orden por SMS.',
      confirmNumber: 'Confirma tu Número',
      isCorrect: '¿Es correcto este número?',
      yesContinue: 'Sí, Continuar',
      changeNumber: 'Cambiar Número',
    },
    customizer: {
      title: 'Personaliza tu Artículo',
      basePrice: 'Precio Base',
      itemTotal: 'Total del Artículo',
      selectUpTo: 'Selecciona hasta',
      required: 'Requerido',
      specialNotes: 'Peticiones Especiales a la Cocina',
      specialNotesPlaceholder: 'ej. Servilletas extra, salsa aparte...',
      updateItem: 'Actualizar Artículo',
    },
    cart: {
      yourOrder: 'Revisión de tu Orden',
      emptyCartTitle: 'Tu Bandeja está Vacía',
      emptyCartDesc: 'Explora nuestro delicioso menú y agrega tus platos favoritos.',
      startOrdering: 'Explorar Menú',
      upsellTitle: 'Frecuentemente Combinado con',
      keepMyOrder: 'Mantener mi Orden',
      confirmCancelModalTitle: '¿Cancelar esta Orden Completa?',
      confirmCancelModalDesc: 'Se eliminarán todos los artículos y el quiosco volverá a la pantalla de bienvenida.',
    },
    confirm: {
      title: 'Por Favor Confirma tu Orden',
      subtitle: 'Revisa los detalles antes de pagar',
      reviewDetails: 'Resumen de la Orden',
      orderType: 'Tipo de Orden',
      table: 'Mesa',
      phone: 'Teléfono SMS',
      confirmAndPay: 'Confirmar y Pagar',
    },
    payment: {
      title: 'Selecciona Método de Pago',
      subtitle: 'Elige tu forma de pago preferida',
      totalDue: 'Total a Pagar',
      creditCard: 'Tarjeta de Crédito / Débito',
      creditCardDesc: 'Inserta chip o acerca tarjeta',
      applePay: 'Apple Pay',
      applePayDesc: 'Acerca tu iPhone o Apple Watch',
      googlePay: 'Google Pay',
      googlePayDesc: 'Acerca tu dispositivo Android',
      giftCard: 'Tarjeta de Regalo',
      giftCardDesc: 'Escanea código de barras',
      cash: 'Efectivo en Mostrador',
      cashDesc: 'Paga directamente con el cajero',
      processing: 'Procesando Pago...',
      authorizing: 'Autorizando con el banco...',
      insertCard: 'Por favor inserta o acerca tu tarjeta',
      holdNearReader: 'Mantén cerca del lector...',
      approved: '¡Pago Aprobado!',
    },
    success: {
      thankYou: '¡Muchas Gracias por tu Orden!',
      orderReceived: 'Tu orden fue enviada a la cocina.',
      orderNumber: 'Número de Orden',
      estimatedTime: 'Tiempo Estimado',
      textAlertSent: 'Te enviaremos un SMS cuando esté listo.',
      printReceipt: 'Imprimir Recibo',
      emailReceipt: 'Recibo por Email',
      smsReceipt: 'Recibo por SMS',
      receiptSent: '¡Recibo enviado con éxito!',
      viewLiveStatus: 'Rastrear en Tiempo Real',
      orderReady: '¡Tu Orden está Lista!',
      pickupCounter: 'Por favor recoge en la Estación A',
      startNewOrder: 'Finalizar / Siguiente Orden',
    },
    status: {
      liveKitchenTitle: 'Seguimiento de Cocina en Vivo',
      step1: 'Orden Recibida',
      step1Desc: 'Ticket impreso en cocina',
      step2: 'Preparando en Parrilla',
      step2Desc: 'Ingredientes frescos al fuego',
      step3: 'Emplatado y Empaque',
      step3Desc: 'Control de calidad final',
      step4: 'Listo para Recoger',
      step4Desc: 'Recoge en el mostrador',
      smsPreviewTitle: 'Teléfono Simulado del Cliente',
      smsReceivedNow: 'Ahora mismo • Alerta SMS',
    },
    a11y: {
      title: 'Opciones de Accesibilidad',
      largeText: 'Texto Grande',
      highContrast: 'Alto Contraste',
      reducedMotion: 'Movimiento Reducido',
      soundVolume: 'Volumen de Sonido',
      screenReader: 'Lector de Pantalla por Voz',
      close: 'Guardar y Cerrar',
    },
    voice: {
      listening: 'Escuchando tu voz...',
      speakNow: 'Habla directamente al micrófono del quiosco',
      trySaying: 'Intenta decir:',
      commandExamples: [
        '"Quiero una hamburguesa de trufa"',
        '"Agregar sándwich de pollo"',
        '"Mostrar bebidas"',
        '"Ver carrito"',
        '"Pagar orden"',
      ],
      micActive: 'Asistente de Voz Activo',
      close: 'Cerrar Asistente',
    },
  },
  fr: {
    welcome: {
      title: 'Bienvenue chez Aura Bistro',
      subtitle: 'Composez votre repas à votre goût • Tactile ou Vocal',
      tapToStart: "Touchez n'importe où pour commencer",
      dineIn: 'Sur Place',
      dineInDesc: 'Service à table',
      takeOut: 'À Emporter',
      takeOutDesc: 'Emballé pour le retrait',
      language: 'Langue',
      accessibility: 'Accessibilité',
      voiceOrder: 'Commande Vocale',
      voiceOrderDesc: 'Parlez naturellement',
    },
    common: {
      back: 'Retour',
      cancel: 'Annuler',
      cancelOrder: 'Annuler la Commande',
      continue: 'Continuer',
      checkout: 'Commander',
      addMore: 'Ajouter des Articles',
      addToCart: 'Ajouter à la Commande',
      customize: 'Personnaliser',
      edit: 'Modifier',
      remove: 'Supprimer',
      subtotal: 'Sous-total',
      tax: 'TVA estimée',
      total: 'Total',
      popular: 'Populaire',
      chefSpecial: 'Spécialité du Chef',
      cal: 'kcal',
      qty: 'Qté',
      mins: 'min',
      search: 'Rechercher',
      searchPlaceholder: 'Burgers, frites, boissons...',
      clear: 'Effacer',
      done: 'Terminé',
      items: 'articles',
      free: 'GRATUIT',
    },
    orderType: {
      title: 'Comment souhaitez-vous votre repas ?',
      subtitle: 'Veuillez choisir où vous souhaitez déguster votre repas',
      takeOutTitle: 'À Emporter',
      takeOutDesc: 'Retrait rapide au comptoir',
      dineInTitle: 'Sur Place',
      dineInDesc: 'Prenez place, nous vous servirons à table',
      enterTable: 'Numéro de Table',
      tablePrompt: 'Entrez le numéro indiqué sur votre table',
      tableNumber: 'Table n°',
    },
    phone: {
      optInTitle: 'Alerte SMS quand votre repas est prêt ?',
      optInDesc: 'Nous vous enverrons un SMS dès que votre plateau sera prêt au comptoir.',
      optInSubtitle: 'Sans application à installer.',
      yesTextMe: 'Oui, envoyer un SMS',
      noThanks: 'Non, continuer à l’écran',
      inputTitle: 'Entrez votre numéro de portable',
      inputDesc: 'Nous vous enverrons le statut de votre commande.',
      skip: 'Passer',
      sendSmsConsent: 'J’accepte de recevoir des SMS pour cette commande.',
      confirmNumber: 'Confirmez votre numéro',
      isCorrect: 'Ce numéro est-il correct ?',
      yesContinue: 'Oui, continuer',
      changeNumber: 'Modifier le numéro',
    },
    customizer: {
      title: 'Personnalisez votre produit',
      basePrice: 'Prix de base',
      itemTotal: 'Total de l’article',
      selectUpTo: 'Choisissez jusqu’à',
      required: 'Obligatoire',
      specialNotes: 'Instructions spéciales cuisine',
      specialNotesPlaceholder: 'ex. Sauce à part, sans piment...',
      updateItem: 'Mettre à jour',
    },
    cart: {
      yourOrder: 'Votre Commande',
      emptyCartTitle: 'Votre plateau est vide',
      emptyCartDesc: 'Découvrez notre carte et ajoutez vos plats préférés.',
      startOrdering: 'Voir le Menu',
      upsellTitle: 'Idéal pour accompagner',
      keepMyOrder: 'Garder ma Commande',
      confirmCancelModalTitle: 'Annuler toute la commande ?',
      confirmCancelModalDesc: 'Tous les articles seront retirés et la borne reviendra à l’accueil.',
    },
    confirm: {
      title: 'Veuillez confirmer votre commande',
      subtitle: 'Vérifiez les détails avant de procéder au paiement',
      reviewDetails: 'Récapitulatif',
      orderType: 'Type de commande',
      table: 'Table',
      phone: 'Téléphone SMS',
      confirmAndPay: 'Confirmer et Payer',
    },
    payment: {
      title: 'Sélectionnez le mode de paiement',
      subtitle: 'Touchez votre moyen de paiement préféré',
      totalDue: 'Montant Total',
      creditCard: 'Carte Bancaire',
      creditCardDesc: 'Sans contact ou insertion puce',
      applePay: 'Apple Pay',
      applePayDesc: 'Approchez votre iPhone / Apple Watch',
      googlePay: 'Google Pay',
      googlePayDesc: 'Approchez votre smartphone Android',
      giftCard: 'Carte Cadeau',
      giftCardDesc: 'Scannez le code-barres',
      cash: 'Espèces au Comptoir',
      cashDesc: 'Réglez directement en caisse',
      processing: 'Traitement du paiement en cours...',
      authorizing: 'Autorisation bancaire...',
      insertCard: 'Veuillez insérer ou approcher votre carte',
      holdNearReader: 'Maintenez près du lecteur...',
      approved: 'Paiement Accepté !',
    },
    success: {
      thankYou: 'Merci pour votre commande !',
      orderReceived: 'Votre commande a été transmise en cuisine.',
      orderNumber: 'Numéro de Commande',
      estimatedTime: 'Temps Estimé',
      textAlertSent: 'Nous vous préviendrons par SMS.',
      printReceipt: 'Imprimer le Reçu',
      emailReceipt: 'Reçu par Email',
      smsReceipt: 'Reçu par SMS',
      receiptSent: 'Reçu envoyé avec succès !',
      viewLiveStatus: 'Suivre la Préparation',
      orderReady: 'Votre commande est prête !',
      pickupCounter: 'Veuillez récupérer votre plateau au comptoir A',
      startNewOrder: 'Terminer / Nouvelle Commande',
    },
    status: {
      liveKitchenTitle: 'Suivi de la Cuisine en Direct',
      step1: 'Commande Reçue',
      step1Desc: 'Ticket imprimé en cuisine',
      step2: 'Préparation & Cuisson',
      step2Desc: 'Ingrédients frais sur le grill',
      step3: 'Dressage & Emballage',
      step3Desc: 'Contrôle qualité final',
      step4: 'Prêt pour le Retrait',
      step4Desc: 'À récupérer au comptoir',
      smsPreviewTitle: 'Aperçu Téléphone Client',
      smsReceivedNow: 'À l’instant • Alerte SMS',
    },
    a11y: {
      title: 'Options d’Accessibilité',
      largeText: 'Texte Agrandie',
      highContrast: 'Contraste Élevé',
      reducedMotion: 'Animations Réduites',
      soundVolume: 'Volume Audio',
      screenReader: 'Lecteur d’Écran Vocal',
      close: 'Enregistrer et Fermer',
    },
    voice: {
      listening: 'À votre écoute...',
      speakNow: 'Parlez naturellement dans le micro',
      trySaying: 'Essayez de dire :',
      commandExamples: [
        '"Ajouter un burger truffe"',
        '"Je veux un sandwich poulet"',
        '"Afficher les boissons"',
        '"Voir le panier"',
        '"Payer"',
      ],
      micActive: 'Assistant Vocal Actif',
      close: 'Fermer l’Assistant',
    },
  },
  ja: {
    welcome: {
      title: 'オーラ・ビストロへようこそ',
      subtitle: 'タッチまたは音声で自由に注文 • 新感覚キオスク',
      tapToStart: '画面をタッチして注文開始',
      dineIn: '店内でお召し上がり',
      dineInDesc: 'テーブルまでお届けします',
      takeOut: 'お持ち帰り',
      takeOutDesc: 'カウンターでお受け取り',
      language: '言語切替',
      accessibility: 'アクセシビリティ',
      voiceOrder: '音声注文',
      voiceOrderDesc: '声で話しかけて注文',
    },
    common: {
      back: '戻る',
      cancel: 'キャンセル',
      cancelOrder: '注文を取り消す',
      continue: '次へ進む',
      checkout: '会計へ進む',
      addMore: '商品を追加する',
      addToCart: 'カートに追加',
      customize: 'カスタマイズ',
      edit: '変更',
      remove: '削除',
      subtotal: '小計',
      tax: '消費税',
      total: '合計金額',
      popular: '人気No.1',
      chefSpecial: 'シェフ特製',
      cal: 'kcal',
      qty: '数量',
      mins: '分',
      search: 'メニュー検索',
      searchPlaceholder: 'バーガー、ポテト、ドリンクを検索...',
      clear: 'クリア',
      done: '完了',
      items: '点',
      free: '無料',
    },
    orderType: {
      title: 'ご利用方法をお選びください',
      subtitle: 'お食事場所を選択してください',
      takeOutTitle: 'お持ち帰り',
      takeOutDesc: '専用パッケージでカウンターにてお渡し',
      dineInTitle: '店内でお召し上がり',
      dineInDesc: 'お席までスタッフがお届けいたします',
      enterTable: 'テーブル番号の入力',
      tablePrompt: '卓上プレートに記載の番号をご入力ください',
      tableNumber: 'テーブル番号 #',
    },
    phone: {
      optInTitle: '出来上がりSMS通知を受け取りますか？',
      optInDesc: 'お料理が完成した瞬間にSMS（ショートメッセージ）でお知らせします。',
      optInSubtitle: 'アプリのインストールは不要です。',
      yesTextMe: 'はい、SMS通知を受け取る',
      noThanks: 'いいえ、画面で確認する',
      inputTitle: '携帯電話番号を入力してください',
      inputDesc: '出来上がり通知をこの番号にお送りします。',
      skip: 'スキップ',
      sendSmsConsent: '注文通知に関するSMS受信に同意します。',
      confirmNumber: '番号の確認',
      isCorrect: 'この電話番号でよろしいですか？',
      yesContinue: 'はい、進む',
      changeNumber: '番号を修正する',
    },
    customizer: {
      title: '商品のカスタマイズ',
      basePrice: '基本価格',
      itemTotal: '商品合計',
      selectUpTo: '選択可能数（最大）',
      required: '必須',
      specialNotes: '調理へのご要望',
      specialNotesPlaceholder: '例: ソース別添え、ナプキン多めなど...',
      updateItem: '変更を保存',
    },
    cart: {
      yourOrder: 'ご注文内容の確認',
      emptyCartTitle: 'カートは空です',
      emptyCartDesc: 'メニューからお好きな商品をお選びください。',
      startOrdering: 'メニューを見る',
      upsellTitle: 'ご一緒にいかがですか？',
      keepMyOrder: '注文を続ける',
      confirmCancelModalTitle: 'ご注文をすべて取り消しますか？',
      confirmCancelModalDesc: 'カート内の商品がすべて削除され、初期画面に戻ります。',
    },
    confirm: {
      title: 'ご注文内容の最終確認',
      subtitle: 'お支払い前に注文内容をご確認ください',
      reviewDetails: 'ご注文明細',
      orderType: 'ご利用タイプ',
      table: 'テーブル番号',
      phone: 'SMS通知先',
      confirmAndPay: '確定してお支払いへ進む',
    },
    payment: {
      title: 'お支払い方法の選択',
      subtitle: 'ご希望の決済方法をタッチしてください',
      totalDue: 'お支払い合計',
      creditCard: 'クレジットカード / デビット',
      creditCardDesc: 'ICチップ挿入またはタッチ決済',
      applePay: 'Apple Pay',
      applePayDesc: 'iPhoneまたはApple Watchをかざしてください',
      googlePay: 'Google Pay',
      googlePayDesc: 'Android端末をかざしてください',
      giftCard: 'ギフトカード / 電子マネー',
      giftCardDesc: 'バーコードをスキャンしてください',
      cash: 'レジにて現金払い',
      cashDesc: '伝票をお持ちの上、レジでお支払い',
      processing: '決済処理中...',
      authorizing: 'カード会社と通信しています...',
      insertCard: 'カードを端末に挿入またはタッチしてください',
      holdNearReader: 'リーダーにかざしてください...',
      approved: '決済が完了しました！',
    },
    success: {
      thankYou: 'ご注文ありがとうございました！',
      orderReceived: '厨房にて調理を開始いたしました。',
      orderNumber: 'ご注文番号',
      estimatedTime: '目安時間',
      textAlertSent: '出来上がり次第、SMSでお知らせします。',
      printReceipt: 'レシート印刷',
      emailReceipt: 'メールで受取',
      smsReceipt: 'SMSで受取',
      receiptSent: 'レシートを送信しました！',
      viewLiveStatus: '調理状況をリアルタイム確認',
      orderReady: 'お料理が出来上がりました！',
      pickupCounter: '受取カウンターAまでお越しください',
      startNewOrder: '終了 / 次のご注文へ',
    },
    status: {
      liveKitchenTitle: '厨房リアルタイム状況',
      step1: '注文受付完了',
      step1Desc: '厨房へ伝票送信完了',
      step2: '調理中',
      step2Desc: 'グリルにて調理中',
      step3: '盛り付け・検品',
      step3Desc: 'パッケージングと最終確認',
      step4: 'お渡し可能',
      step4Desc: 'カウンターにてお受け取りください',
      smsPreviewTitle: 'お客様のスマートフォン画面',
      smsReceivedNow: 'たった今 • SMS通知',
    },
    a11y: {
      title: 'アクセシビリティ設定',
      largeText: '文字サイズ拡大',
      highContrast: 'ハイコントラスト表示',
      reducedMotion: 'アニメーション効果を減らす',
      soundVolume: '操作音・音声案内音量',
      screenReader: '画面読み上げアシスト',
      close: '保存して閉じる',
    },
    voice: {
      listening: 'お声を聞き取っています...',
      speakNow: 'マイクに向かってお話しください',
      trySaying: '発話例:',
      commandExamples: [
        '「トリュフバーガーを追加」',
        '「チキンサンドを注文」',
        '「ドリンクを見せて」',
        '「カートを確認」',
        '「会計に進む」',
      ],
      micActive: '音声アシスタント起動中',
      close: '閉じる',
    },
  },
};
