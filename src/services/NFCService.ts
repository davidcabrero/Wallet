import NfcManager, { NfcTech } from 'react-native-nfc-manager';
import { NFCPaymentData } from '../types';

export class NFCService {
  static async initNFC(): Promise<boolean> {
    try {
      await NfcManager.start();
      return true;
    } catch (ex) {
      console.warn('NFC not supported', ex);
      return false;
    }
  }

  static async isNFCEnabled(): Promise<boolean> {
    try {
      return await NfcManager.isEnabled();
    } catch (ex) {
      console.warn('Error checking NFC status', ex);
      return false;
    }
  }

  static async processPayment(paymentData: NFCPaymentData): Promise<boolean> {
    try {
      // Request NFC technology
      await NfcManager.requestTechnology(NfcTech.Ndef);

      // Simulate payment processing
      // En una implementación real, aquí se enviarían los datos de pago
      // a un terminal de pago o se comunicaría con el sistema bancario
      
      console.log('Processing payment:', paymentData);
      
      // Simulate processing delay
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Return success for simulation
      return true;
    } catch (ex) {
      console.error('Payment failed', ex);
      return false;
    } finally {
      try {
        await NfcManager.cancelTechnologyRequest();
      } catch (ex) {
        console.warn('Error canceling NFC technology request', ex);
      }
    }
  }

  static async readNFCTag(): Promise<any> {
    try {
      await NfcManager.requestTechnology(NfcTech.Ndef);
      const tag = await NfcManager.getTag();
      return tag;
    } catch (ex) {
      console.error('Error reading NFC tag', ex);
      throw ex;
    } finally {
      try {
        await NfcManager.cancelTechnologyRequest();
      } catch (ex) {
        console.warn('Error canceling NFC technology request', ex);
      }
    }
  }

  static cleanup() {
    try {
      NfcManager.stop();
    } catch (ex) {
      console.warn('Error stopping NFC manager', ex);
    }
  }
}
