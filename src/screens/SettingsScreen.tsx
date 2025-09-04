import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Switch,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialIcons';

const SettingsScreen: React.FC = () => {
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);
  const [biometricEnabled, setBiometricEnabled] = React.useState(false);
  const [nfcEnabled, setNfcEnabled] = React.useState(true);

  const handleNotificationToggle = (value: boolean) => {
    setNotificationsEnabled(value);
    // Aquí se implementaría la lógica para habilitar/deshabilitar notificaciones
  };

  const handleBiometricToggle = (value: boolean) => {
    setBiometricEnabled(value);
    // Aquí se implementaría la lógica para habilitar/deshabilitar biometría
  };

  const handleNfcToggle = (value: boolean) => {
    setNfcEnabled(value);
    // Aquí se implementaría la lógica para habilitar/deshabilitar NFC
  };

  const showAbout = () => {
    Alert.alert(
      'Acerca de Wallet App',
      'Versión 1.0.0\n\nUna aplicación segura para realizar pagos móviles con tecnología NFC.\n\nDesarrollado con React Native.',
      [{ text: 'OK' }]
    );
  };

  const showPrivacyPolicy = () => {
    Alert.alert(
      'Política de Privacidad',
      'Tu privacidad es importante para nosotros. Todos los datos de las tarjetas se almacenan de forma segura en tu dispositivo y se encriptan usando algoritmos de grado bancario.',
      [{ text: 'OK' }]
    );
  };

  const showTerms = () => {
    Alert.alert(
      'Términos y Condiciones',
      'Al usar esta aplicación, aceptas nuestros términos y condiciones. Esta aplicación es solo para fines demostrativos.',
      [{ text: 'OK' }]
    );
  };

  const SettingItem = ({ 
    icon, 
    title, 
    subtitle, 
    onPress, 
    rightComponent 
  }: {
    icon: string;
    title: string;
    subtitle?: string;
    onPress?: () => void;
    rightComponent?: React.ReactNode;
  }) => (
    <TouchableOpacity style={styles.settingItem} onPress={onPress}>
      <View style={styles.settingLeft}>
        <View style={styles.settingIcon}>
          <Icon name={icon} size={20} color="#6366f1" />
        </View>
        <View style={styles.settingContent}>
          <Text style={styles.settingTitle}>{title}</Text>
          {subtitle && <Text style={styles.settingSubtitle}>{subtitle}</Text>}
        </View>
      </View>
      <View style={styles.settingRight}>
        {rightComponent || <Icon name="chevron-right" size={20} color="#9ca3af" />}
      </View>
    </TouchableOpacity>
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Configuración</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Seguridad</Text>
        
        <SettingItem
          icon="notifications"
          title="Notificaciones"
          subtitle="Recibir alertas de pagos y transacciones"
          rightComponent={
            <Switch
              value={notificationsEnabled}
              onValueChange={handleNotificationToggle}
              trackColor={{ false: '#f3f4f6', true: '#c7d2fe' }}
              thumbColor={notificationsEnabled ? '#6366f1' : '#9ca3af'}
            />
          }
        />

        <SettingItem
          icon="fingerprint"
          title="Autenticación Biométrica"
          subtitle="Usar huella dactilar o Face ID"
          rightComponent={
            <Switch
              value={biometricEnabled}
              onValueChange={handleBiometricToggle}
              trackColor={{ false: '#f3f4f6', true: '#c7d2fe' }}
              thumbColor={biometricEnabled ? '#6366f1' : '#9ca3af'}
            />
          }
        />

        <SettingItem
          icon="nfc"
          title="Pagos NFC"
          subtitle="Habilitar pagos sin contacto"
          rightComponent={
            <Switch
              value={nfcEnabled}
              onValueChange={handleNfcToggle}
              trackColor={{ false: '#f3f4f6', true: '#c7d2fe' }}
              thumbColor={nfcEnabled ? '#6366f1' : '#9ca3af'}
            />
          }
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Cuenta</Text>
        
        <SettingItem
          icon="history"
          title="Historial de Transacciones"
          subtitle="Ver todas las transacciones"
          onPress={() => {
            // Navegar al historial
          }}
        />

        <SettingItem
          icon="backup"
          title="Respaldo y Sincronización"
          subtitle="Configurar respaldo en la nube"
          onPress={() => {
            Alert.alert('Próximamente', 'Esta función estará disponible pronto');
          }}
        />

        <SettingItem
          icon="support"
          title="Soporte al Cliente"
          subtitle="Obtener ayuda y soporte"
          onPress={() => {
            Alert.alert('Soporte', 'Contacta con soporte en: support@walletapp.com');
          }}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Información</Text>
        
        <SettingItem
          icon="info"
          title="Acerca de"
          subtitle="Información de la aplicación"
          onPress={showAbout}
        />

        <SettingItem
          icon="privacy-tip"
          title="Política de Privacidad"
          subtitle="Cómo protegemos tus datos"
          onPress={showPrivacyPolicy}
        />

        <SettingItem
          icon="description"
          title="Términos y Condiciones"
          subtitle="Términos de uso de la aplicación"
          onPress={showTerms}
        />
      </View>

      <View style={styles.footer}>
        <Text style={styles.footerText}>Wallet App v1.0.0</Text>
        <Text style={styles.footerSubtext}>
          Desarrollado con React Native
        </Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1f2937',
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 12,
    marginHorizontal: 20,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#ffffff',
    padding: 16,
    marginHorizontal: 20,
    marginBottom: 2,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  settingContent: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#1f2937',
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    color: '#6b7280',
  },
  settingRight: {
    marginLeft: 12,
  },
  footer: {
    alignItems: 'center',
    padding: 20,
    paddingBottom: 40,
  },
  footerText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6b7280',
    marginBottom: 4,
  },
  footerSubtext: {
    fontSize: 12,
    color: '#9ca3af',
  },
});

export default SettingsScreen;
