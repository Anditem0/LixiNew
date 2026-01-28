export enum ScreenType {
  HOME = 'HOME',
  SCRATCH = 'SCRATCH',
  RESULT = 'RESULT'
}

export interface WishItem {
  id: string;
  icon: string;
  title: string;
  description: string;
}

export interface Prize {
  amount: number;
  text: string;
  code: string;
  message: string;
}