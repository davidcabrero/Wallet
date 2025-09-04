# Wallet App - Aplicación de Pagos Móviles con NFC

Una moderna aplicación móvil desarrollada en React Native que permite realizar pagos sin contacto utilizando tecnología NFC.

## 🚀 Características

- **Gestión de Tarjetas**: Agregar, eliminar y gestionar múltiples tarjetas de pago
- **Pagos NFC**: Realizar pagos sin contacto acercando el dispositivo a terminales de pago
- **Interfaz Moderna**: Diseño elegante y intuitivo con gradientes y animaciones
- **Notificaciones**: Confirmaciones instantáneas de pagos realizados
- **Historial**: Seguimiento completo de todas las transacciones
- **Seguridad**: Almacenamiento seguro de información sensible

## 📱 Pantallas Principales

### 🏠 Inicio
- Vista general del saldo y tarjeta principal
- Acciones rápidas para funciones principales
- Historial de transacciones recientes

### 💳 Tarjetas
- Lista de todas las tarjetas registradas
- Agregar nuevas tarjetas con validación
- Establecer tarjeta predeterminada
- Eliminar tarjetas no deseadas

### 💰 Pagos
- Interfaz de pago con tecnología NFC
- Selección de tarjeta para el pago
- Indicador visual del estado de NFC
- Animaciones durante el proceso de pago

### ⚙️ Configuración
- Ajustes de notificaciones
- Configuración de seguridad
- Información de la aplicación

## 🛠️ Tecnologías Utilizadas

- **React Native** - Framework para desarrollo móvil multiplataforma
- **TypeScript** - Tipado estático para JavaScript
- **React Navigation** - Navegación entre pantallas
- **NFC Manager** - Gestión de tecnología NFC
- **AsyncStorage** - Almacenamiento local de datos
- **Vector Icons** - Iconografía moderna
- **Linear Gradient** - Gradientes para diseño moderno
- **Push Notifications** - Notificaciones push

## 📦 Instalación y Configuración

### Prerrequisitos
- Node.js (v16 o superior)
- React Native CLI
- Android Studio (para Android)
- Xcode (para iOS)

### Pasos de Instalación

1. **Clonar el repositorio**
   ```bash
   git clone [repository-url]
   cd wallet-app
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Instalar dependencias iOS (solo para iOS)**
   ```bash
   cd ios && pod install && cd ..
   ```

4. **Ejecutar en Android**
   ```bash
   npm run android
   ```

5. **Ejecutar en iOS**
   ```bash
   npm run ios
   ```

## 🔧 Configuración de NFC

### Android
Agregar permisos en `android/app/src/main/AndroidManifest.xml`:
```xml
<uses-permission android:name="android.permission.NFC" />
<uses-feature android:name="android.hardware.nfc" android:required="true" />
```

### iOS
Configurar capacidades NFC en Xcode y agregar entitlements necesarios.

## 🏗️ Estructura del Proyecto

```
src/
├── components/        # Componentes reutilizables
├── screens/          # Pantallas de la aplicación
│   ├── HomeScreen.tsx
│   ├── CardsScreen.tsx
│   ├── AddCardScreen.tsx
│   ├── PaymentScreen.tsx
│   └── SettingsScreen.tsx
├── services/         # Servicios y lógica de negocio
│   ├── StorageService.ts
│   └── NFCService.ts
├── types/           # Definiciones de tipos TypeScript
│   └── index.ts
└── utils/           # Utilidades y helpers
```

## 🔒 Seguridad

- **Encriptación**: Datos sensibles encriptados usando algoritmos de grado bancario
- **Almacenamiento Local**: Información almacenada de forma segura en el dispositivo
- **Validación**: Validación estricta de todos los inputs del usuario
- **NFC Seguro**: Implementación segura de comunicación NFC
