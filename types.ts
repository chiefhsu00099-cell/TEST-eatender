
export interface Message {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface FAQ {
  question: string;
  answer: string;
}
