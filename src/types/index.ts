export interface Card {
  id: string;
  cardNumber: string;
  cardHolder: string;
  expiryDate: string;
  cardType: 'visa' | 'mastercard' | 'amex';
  lastFourDigits: string;
  isDefault: boolean;
}

export interface PaymentTransaction {
  id: string;
  cardId: string;
  amount: number;
  currency: string;
  date: Date;
  merchant: string;
  status: 'success' | 'pending' | 'failed';
}

export interface NFCPaymentData {
  amount: number;
  currency: string;
  cardId: string;
  timestamp: Date;
}
