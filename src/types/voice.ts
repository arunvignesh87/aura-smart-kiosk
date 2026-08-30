export type VoiceIntentType =
  | 'ADD_ITEM'
  | 'NAVIGATE_CATEGORY'
  | 'CUSTOMIZE_ITEM'
  | 'VIEW_CART'
  | 'CHECKOUT'
  | 'SET_ORDER_TYPE'
  | 'SEARCH'
  | 'CLEAR_CART'
  | 'GO_BACK'
  | 'START_OVER'
  | 'HELP'
  | 'UNKNOWN';

export interface ParsedVoiceIntent {
  type: VoiceIntentType;
  rawTranscript: string;
  confidence: number;
  productMatch?: {
    id: string;
    name: string;
  };
  categoryMatch?: {
    id: string;
    name: string;
  };
  modifierMatches?: string[];
  orderTypeMatch?: 'TAKE_OUT' | 'DINE_IN';
  searchQuery?: string;
  spokenFeedback: string;
}

export type VoiceState = 'IDLE' | 'LISTENING' | 'PROCESSING' | 'SPEAKING' | 'ERROR';
