export interface Option {
  id: string;
  title: string;
  group: string;
  conflictsWith: string[];
}

export interface ConversationOptions {
  id: string;
  optionIds: string[];
  customInstructions: string | null;
}
