# Instrucciones para Ejecutar la Aplicación Wallet

## 🚀 Pasos para Ejecutar la Aplicación

### Requisitos Previos
1. **Node.js** instalado (v16 o superior)
2. **Android Studio** con SDK configurado
3. **Dispositivo Android** conectado o **Emulador Android** ejecutándose
4. **USB Debugging** habilitado en el dispositivo

### Comandos para Ejecutar

#### 1. Verificar Dependencias
```bash
npm install
```

#### 2. Iniciar Metro Bundler (en una terminal separada)
```bash
npm start
```

#### 3. Ejecutar en Android
```bash
npm run android
# o
npx react-native run-android
```

#### 4. Ejecutar en iOS (Solo macOS)
```bash
npm run ios
# o
npx react-native run-ios
```

### 🔧 Configuración Adicional para NFC

#### Android
1. Asegúrate de que el dispositivo tenga soporte NFC
2. Habilita NFC en Configuración > Conexiones > NFC
3. Instala la aplicación en un dispositivo físico (el emulador no soporta NFC)

#### iOS
1. Requiere dispositivo físico con soporte NFC (iPhone 7 o superior)
2. Configurar permisos NFC en Xcode
3. Agregar entitlements necesarios

### 📱 Funcionalidades de la Aplicación

1. **Pantalla de Inicio**: Vista general con saldo y transacciones recientes
2. **Gestión de Tarjetas**: Agregar, eliminar y establecer tarjetas predeterminadas
3. **Pagos NFC**: Realizar pagos acercando el dispositivo a terminales
4. **Configuración**: Ajustar notificaciones y configuraciones de seguridad

### 🐛 Solución de Problemas

#### Error: No devices found
- Conecta un dispositivo Android con USB debugging habilitado
- O inicia un emulador Android desde Android Studio

#### Error: Metro Bundler no inicia
```bash
npx react-native start --reset-cache
```

#### Error: Dependencies not found
```bash
npm install
cd android && ./gradlew clean && cd ..
```

#### Para Limpiar y Reconstruir
```bash
npm start -- --reset-cache
cd android && ./gradlew clean && cd ..
npm run android
```

### 📋 Notas Importantes

- La aplicación está optimizada para dispositivos físicos debido a la funcionalidad NFC
- Los pagos son simulados para propósitos demostrativos
- Los datos se almacenan localmente en el dispositivo
- Para producción, se requieren medidas de seguridad adicionales

### 🎯 Datos de Prueba

Para probar la aplicación, puedes usar estos números de tarjeta de prueba:

**Visa**: 4111 1111 1111 1111
**Mastercard**: 5555 5555 5555 4444
**American Express**: 3782 822463 10005

- **Fecha de vencimiento**: Cualquier fecha futura (ej: 12/26)
- **CVV**: Cualquier 3-4 dígitos (ej: 123)
- **Nombre**: Cualquier nombre

### 📞 Soporte

Si encuentras problemas durante la ejecución:
1. Verifica que todas las dependencias estén instaladas
2. Asegúrate de que el dispositivo/emulador esté conectado
3. Revisa los logs en la terminal para errores específicos
