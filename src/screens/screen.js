import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView,
  Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function SuccessScreen({ navigation, route }) {
  const { formData, location } = route.params || {};

  const folio = Math.floor(1000 + Math.random() * 9000).toString().padStart(4, '0');

  const handleFinish = () => {
    navigation.navigate('Home'); 
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      
      <View style={styles.successIcon}>
        <Ionicons name="checkmark-circle" size={80} color="#27ae60" />
      </View>

      <Text style={styles.successTitle}>¡Operación exitosa!</Text>

      <View style={styles.infoSection}>
        <Text style={styles.sectionLabel}>Nombre:</Text>
        <Text style={styles.userName}>{formData?.nombre || 'Usuario'}</Text>
      </View>

      {/* Información de entrega */}
      <View style={styles.deliverySection}>
        <Text style={styles.sectionLabel}>Tu kit de asistencia se entregará:</Text>
        <View style={styles.deliveryInfo}>
          <Ionicons name="calendar" size={20} color="#3498db" />
          <Text style={styles.deliveryText}>
            10 de Octubre 2025 a las 6:30 pm
          </Text>
        </View>
        <View style={styles.locationInfo}>
          <Ionicons name="location" size={20} color="#e74c3c" />
          <Text style={styles.locationText}>
            en ({location?.latitude?.toFixed(4) || '19.6757'}, {location?.longitude?.toFixed(4) || '-99.8015'})
          </Text>
        </View>
      </View>

      {/* Folio de seguimiento */}
      <View style={styles.folioSection}>
        <Text style={styles.sectionLabel}>Tu folio de seguimiento es:</Text>
        <View style={styles.folioContainer}>
          <Ionicons name="document-text" size={24} color="#f39c12" />
          <Text style={styles.folioText}>#{folio}</Text>
        </View>
      </View>

      {/* Mensaje final */}
      <View style={styles.messageSection}>
        <Text style={styles.messageText}>
          ¡Procura estar atento a la hora y ubicación!
        </Text>
      </View>

      {/* Botones */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.finishButton]}
          onPress={handleFinish}
        >
          <Ionicons name="home" size={20} color="#ecf0f1" />
          <Text style={styles.finishButtonText}> Finalizar</Text>
        </TouchableOpacity>
      </View>

      {/* Información adicional (opcional) */}
      <View style={styles.additionalInfo}>
        <Text style={styles.additionalText}>
          Guarda este folio para cualquier consulta sobre tu reporte.
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2c3e50',
  },
  contentContainer: {
    padding: 25,
    alignItems: 'center',
  },
  successIcon: {
    marginTop: 20,
    marginBottom: 20,
  },
  successTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#27ae60',
    textAlign: 'center',
    marginBottom: 30,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  infoSection: {
    backgroundColor: '#34495e',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    width: '100%',
    alignItems: 'center',
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  sectionLabel: {
    fontSize: 16,
    color: '#bdc3c7',
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  userName: {
    fontSize: 22,
    color: '#ecf0f1',
    fontWeight: 'bold',
    textAlign: 'center',
  },
  deliverySection: {
    backgroundColor: '#34495e',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    width: '100%',
    borderLeftWidth: 4,
    borderLeftColor: '#e74c3c',
  },
  deliveryInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2c3e50',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  deliveryText: {
    fontSize: 16,
    color: '#ecf0f1',
    marginLeft: 10,
    fontWeight: '500',
  },
  locationInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2c3e50',
    padding: 15,
    borderRadius: 10,
  },
  locationText: {
    fontSize: 14,
    color: '#ecf0f1',
    marginLeft: 10,
    fontStyle: 'italic',
  },
  folioSection: {
    backgroundColor: '#34495e',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
    width: '100%',
    borderLeftWidth: 4,
    borderLeftColor: '#f39c12',
  },
  folioContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2c3e50',
    padding: 20,
    borderRadius: 10,
    justifyContent: 'center',
  },
  folioText: {
    fontSize: 28,
    color: '#f39c12',
    fontWeight: 'bold',
    marginLeft: 10,
    letterSpacing: 2,
  },
  messageSection: {
    backgroundColor: '#34495e',
    borderRadius: 15,
    padding: 25,
    marginBottom: 25,
    width: '100%',
    borderWidth: 2,
    borderColor: '#27ae60',
  },
  messageText: {
    fontSize: 18,
    color: '#ecf0f1',
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 24,
  },
  buttonContainer: {
    width: '100%',
    marginBottom: 20,
  },
  button: {
    flexDirection: 'row',
    paddingVertical: 18,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  finishButton: {
    backgroundColor: '#27ae60',
  },
  finishButtonText: {
    color: '#ecf0f1',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 5,
  },
  additionalInfo: {
    backgroundColor: '#2c3e50',
    borderRadius: 10,
    padding: 15,
    width: '100%',
  },
  additionalText: {
    fontSize: 14,
    color: '#bdc3c7',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});