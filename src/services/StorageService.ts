import AsyncStorage from '@react-native-async-storage/async-storage';
import { Card, PaymentTransaction } from '../types';

const CARDS_STORAGE_KEY = '@wallet_cards';
const TRANSACTIONS_STORAGE_KEY = '@wallet_transactions';

export const StorageService = {
  // Cards Management
  async getCards(): Promise<Card[]> {
    try {
      const cardsJSON = await AsyncStorage.getItem(CARDS_STORAGE_KEY);
      return cardsJSON ? JSON.parse(cardsJSON) : [];
    } catch (error) {
      console.error('Error getting cards:', error);
      return [];
    }
  },

  async saveCard(card: Card): Promise<void> {
    try {
      const cards = await this.getCards();
      const updatedCards = [...cards, card];
      await AsyncStorage.setItem(CARDS_STORAGE_KEY, JSON.stringify(updatedCards));
    } catch (error) {
      console.error('Error saving card:', error);
      throw error;
    }
  },

  async deleteCard(cardId: string): Promise<void> {
    try {
      const cards = await this.getCards();
      const filteredCards = cards.filter(card => card.id !== cardId);
      await AsyncStorage.setItem(CARDS_STORAGE_KEY, JSON.stringify(filteredCards));
    } catch (error) {
      console.error('Error deleting card:', error);
      throw error;
    }
  },

  async setDefaultCard(cardId: string): Promise<void> {
    try {
      const cards = await this.getCards();
      const updatedCards = cards.map(card => ({
        ...card,
        isDefault: card.id === cardId
      }));
      await AsyncStorage.setItem(CARDS_STORAGE_KEY, JSON.stringify(updatedCards));
    } catch (error) {
      console.error('Error setting default card:', error);
      throw error;
    }
  },

  // Transactions Management
  async getTransactions(): Promise<PaymentTransaction[]> {
    try {
      const transactionsJSON = await AsyncStorage.getItem(TRANSACTIONS_STORAGE_KEY);
      return transactionsJSON ? JSON.parse(transactionsJSON) : [];
    } catch (error) {
      console.error('Error getting transactions:', error);
      return [];
    }
  },

  async saveTransaction(transaction: PaymentTransaction): Promise<void> {
    try {
      const transactions = await this.getTransactions();
      const updatedTransactions = [transaction, ...transactions];
      await AsyncStorage.setItem(TRANSACTIONS_STORAGE_KEY, JSON.stringify(updatedTransactions));
    } catch (error) {
      console.error('Error saving transaction:', error);
      throw error;
    }
  }
};
