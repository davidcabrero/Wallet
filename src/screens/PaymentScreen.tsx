import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Alert,
  Animated,
  Vibration,
  Platform,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/MaterialIcons';
import PushNotification from 'react-native-push-notification';
import { Card, PaymentTransaction } from '../types';
import { StorageService } from '../services/StorageService';
import { NFCService } from '../services/NFCService';

const PaymentScreen: React.FC = () => {
  const [cards, setCards] = useState<Card[]>([]);
  const [selectedCard, setSelectedCard] = useState<Card | null>(null);
  const [isNFCEnabled, setIsNFCEnabled] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    loadCards();
    checkNFCStatus();
    setupNotifications();
  }, []);

  useEffect(() => {
    if (isProcessing) {
      startPulseAnimation();
    } else {
      stopPulseAnimation();
    }
  }, [isProcessing]);

  const loadCards = async () => {
    try {
      const cardsData = await StorageService.getCards();
      setCards(cardsData);
      const defaultCard = cardsData.find(card => card.isDefault);
      setSelectedCard(defaultCard || cardsData[0] || null);
    } catch (error) {
      Alert.alert('Error', 'No se pudieron cargar las tarjetas');
    }
  };

  const checkNFCStatus = async () => {
    const nfcInitialized = await NFCService.initNFC();
    if (nfcInitialized) {
      const enabled = await NFCService.isNFCEnabled();
      setIsNFCEnabled(enabled);
    }
  };

  const setupNotifications = () => {
    PushNotification.configure({
      onNotification: function(notification) {
        console.log('Notification:', notification);
      },
      requestPermissions: Platform.OS === 'ios',
    });
  };

  const startPulseAnimation = () => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  };

  const stopPulseAnimation = () => {
    pulseAnim.stopAnimation();
    Animated.timing(pulseAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const generateTransactionId = () => {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  };

  const showPaymentNotification = (amount: number, merchant: string) => {
    PushNotification.localNotification({
      title: 'Pago Exitoso',
      message: `$${amount.toFixed(2)} pagado en ${merchant}`,
      playSound: true,
      soundName: 'default',
    });
  };

  const processPayment = async () => {
    if (!selectedCard) {
      Alert.alert('Error', 'Selecciona una tarjeta para pagar');
      return;
    }

    if (!isNFCEnabled) {
      Alert.alert(
        'NFC Deshabilitado',
        'Por favor habilita NFC en la configuración de tu dispositivo'
      );
      return;
    }

    setIsProcessing(true);
    Vibration.vibrate(100);

    try {
      // Simular lectura de terminal de pago
      const mockAmount = Math.floor(Math.random() * 100) + 10;
      const mockMerchant = 'Tienda Demo';

      const paymentData = {
        amount: mockAmount,
        currency: 'MXN',
        cardId: selectedCard.id,
        timestamp: new Date(),
      };

      const paymentSuccess = await NFCService.processPayment(paymentData);

      if (paymentSuccess) {
        // Guardar transacción
        const transaction: PaymentTransaction = {
          id: generateTransactionId(),
          cardId: selectedCard.id,
          amount: mockAmount,
          currency: 'MXN',
          date: new Date(),
          merchant: mockMerchant,
          status: 'success',
        };

        await StorageService.saveTransaction(transaction);

        // Mostrar notificación
        showPaymentNotification(mockAmount, mockMerchant);

        // Vibración de éxito
        Vibration.vibrate([0, 100, 100, 100]);

        Alert.alert(
          'Pago Exitoso',
          `Se han cobrado $${mockAmount.toFixed(2)} de tu tarjeta terminada en ${selectedCard.lastFourDigits}`,
          [{ text: 'OK' }]
        );
      } else {
        Alert.alert('Error', 'No se pudo procesar el pago. Intenta nuevamente.');
      }
    } catch (error) {
      Alert.alert('Error', 'Ocurrió un error durante el pago');
    } finally {
      setIsProcessing(false);
    }
  };

  const getCardIcon = (cardType: string) => {
    switch (cardType) {
      case 'visa': return 'payment';
      case 'mastercard': return 'credit-card';
      case 'amex': return 'account-balance-wallet';
      default: return 'credit-card';
    }
  };

  const getCardColors = (cardType: string) => {
    switch (cardType) {
      case 'visa': return ['#1434cb', '#1e40af'];
      case 'mastercard': return ['#eb1c26', '#f87171'];
      case 'amex': return ['#006fcf', '#3b82f6'];
      default: return ['#6b7280', '#9ca3af'];
    }
  };

  if (cards.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Icon name="credit-card" size={64} color="#d1d5db" />
        <Text style={styles.emptyTitle}>No hay tarjetas</Text>
        <Text style={styles.emptyDescription}>
          Agrega una tarjeta para comenzar a realizar pagos
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Realizar Pago</Text>
        <View style={[styles.nfcStatus, isNFCEnabled && styles.nfcEnabled]}>
          <Icon 
            name="nfc" 
            size={16} 
            color={isNFCEnabled ? '#10b981' : '#ef4444'} 
          />
          <Text style={[
            styles.nfcText,
            isNFCEnabled ? styles.nfcEnabledText : styles.nfcDisabledText
          ]}>
            {isNFCEnabled ? 'NFC Activo' : 'NFC Inactivo'}
          </Text>
        </View>
      </View>

      {selectedCard && (
        <View style={styles.selectedCardContainer}>
          <Text style={styles.sectionTitle}>Tarjeta Seleccionada</Text>
          <LinearGradient
            colors={getCardColors(selectedCard.cardType)}
            style={styles.selectedCard}
          >
            <View style={styles.cardHeader}>
              <Icon name={getCardIcon(selectedCard.cardType)} size={28} color="#ffffff" />
              <Text style={styles.cardType}>{selectedCard.cardType.toUpperCase()}</Text>
            </View>
            <Text style={styles.cardNumber}>
              •••• •••• •••• {selectedCard.lastFourDigits}
            </Text>
            <Text style={styles.cardHolder}>{selectedCard.cardHolder}</Text>
          </LinearGradient>
        </View>
      )}

      <View style={styles.paymentContainer}>
        <Animated.View style={[
          styles.nfcIndicator,
          { transform: [{ scale: pulseAnim }] }
        ]}>
          <LinearGradient
            colors={isProcessing ? ['#10b981', '#059669'] : ['#6366f1', '#4f46e5']}
            style={styles.nfcCircle}
          >
            <Icon 
              name={isProcessing ? "payment" : "nfc"} 
              size={48} 
              color="#ffffff" 
            />
          </LinearGradient>
        </Animated.View>

        <Text style={styles.instructionTitle}>
          {isProcessing ? 'Procesando Pago...' : 'Acerca tu dispositivo'}
        </Text>
        <Text style={styles.instructionText}>
          {isProcessing 
            ? 'Mantén el dispositivo cerca del terminal'
            : 'Coloca tu teléfono cerca del terminal de pago NFC'
          }
        </Text>

        <TouchableOpacity
          style={[
            styles.payButton,
            (!isNFCEnabled || isProcessing) && styles.payButtonDisabled
          ]}
          onPress={processPayment}
          disabled={!isNFCEnabled || isProcessing}
        >
          <Text style={styles.payButtonText}>
            {isProcessing ? 'Procesando...' : 'Iniciar Pago NFC'}
          </Text>
        </TouchableOpacity>

        {cards.length > 1 && (
          <View style={styles.cardSelector}>
            <Text style={styles.selectorTitle}>Cambiar Tarjeta</Text>
            <View style={styles.cardOptions}>
              {cards.map((card) => (
                <TouchableOpacity
                  key={card.id}
                  style={[
                    styles.cardOption,
                    selectedCard?.id === card.id && styles.cardOptionSelected
                  ]}
                  onPress={() => setSelectedCard(card)}
                >
                  <Text style={styles.cardOptionText}>
                    •••• {card.lastFourDigits}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
    backgroundColor: '#f8fafc',
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#374151',
    marginTop: 16,
    marginBottom: 8,
  },
  emptyDescription: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  nfcStatus: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: '#fee2e2',
  },
  nfcEnabled: {
    backgroundColor: '#d1fae5',
  },
  nfcText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  nfcEnabledText: {
    color: '#065f46',
  },
  nfcDisabledText: {
    color: '#991b1b',
  },
  selectedCardContainer: {
    padding: 20,
    paddingTop: 0,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
  },
  selectedCard: {
    borderRadius: 12,
    padding: 16,
    height: 120,
    justifyContent: 'space-between',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardType: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ffffff',
    opacity: 0.9,
  },
  cardNumber: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ffffff',
    letterSpacing: 1,
  },
  cardHolder: {
    fontSize: 14,
    color: '#ffffff',
    opacity: 0.9,
  },
  paymentContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  nfcIndicator: {
    marginBottom: 40,
  },
  nfcCircle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    justifyContent: 'center',
    alignItems: 'center',
  },
  instructionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
    marginBottom: 8,
  },
  instructionText: {
    fontSize: 16,
    color: '#6b7280',
    textAlign: 'center',
    marginBottom: 40,
    lineHeight: 24,
  },
  payButton: {
    backgroundColor: '#6366f1',
    paddingHorizontal: 32,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 40,
  },
  payButtonDisabled: {
    backgroundColor: '#9ca3af',
  },
  payButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
  cardSelector: {
    width: '100%',
  },
  selectorTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
    textAlign: 'center',
  },
  cardOptions: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  cardOption: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginHorizontal: 4,
    marginVertical: 4,
    borderWidth: 2,
    borderColor: '#e5e7eb',
  },
  cardOptionSelected: {
    borderColor: '#6366f1',
    backgroundColor: '#f0f9ff',
  },
  cardOptionText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#374151',
  },
});

export default PaymentScreen;
