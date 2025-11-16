import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  ScrollView,
  Alert 
} from 'react-native';

export default function ConfirmationScreen({ navigation, route }) {
  const { formData, ubicacion, fechaEntrega } = route.params;

  const handleAccept = async () => {
    try {

      Alert.alert(
        'Éxito', 
        'Tu reporte ha sido registrado correctamente',
        [{ text: 'OK', onPress: () => navigation.navigate('Home') }]
      );
      
    } catch (error) {
      Alert.alert('Error', 'No se pudo guardar el reporte');
    }
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Ingresa tus datos</Text>
      
      {/* Información del usuario */}
      <View style={styles.infoCard}>
        <Text style={styles.infoLabel}>Nombre:</Text>
        <Text style={styles.infoText}>{formData.nombre}</Text>
      </View>

      {/* Información de ubicación */}
      <View style={styles.locationCard}>
        <Text style={styles.cardTitle}>El centro de acopio se encuentra en:</Text>
        <Text style={styles.locationText}>• {ubicacion}</Text>
      </View>

      {/* Información de entrega */}
      <View style={styles.deliveryCard}>
        <Text style={styles.cardTitle}>Tu kit de asistencia se entregará:</Text>
        <Text style={styles.deliveryText}>• {fechaEntrega}</Text>
      </View>

      {/* Pregunta de confirmación */}
      <View style={styles.confirmationCard}>
        <Text style={styles.confirmationText}>¿Aceptas esta operación?</Text>
      </View>

      {/* Botones */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.cancelButton]}
          onPress={handleCancel}
        >
          <Text style={styles.cancelButtonText}>Cancelar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.acceptButton]}
          onPress={handleAccept}
        >
          <Text style={styles.acceptButtonText}>Aceptar</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#2c3e50',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#ecf0f1',
    textAlign: 'center',
    marginBottom: 25,
    marginTop: 10,
  },
  infoCard: {
    backgroundColor: '#34495e',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
  },
  infoLabel: {
    fontSize: 14,
    color: '#bdc3c7',
    marginBottom: 5,
  },
  infoText: {
    fontSize: 16,
    color: '#ecf0f1',
    fontWeight: '600',
  },
  locationCard: {
    backgroundColor: '#34495e',
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  deliveryCard: {
    backgroundColor: '#34495e',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#e74c3c',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ecf0f1',
    marginBottom: 10,
  },
  locationText: {
    fontSize: 14,
    color: '#ecf0f1',
    lineHeight: 20,
  },
  deliveryText: {
    fontSize: 14,
    color: '#ecf0f1',
    fontWeight: '500',
  },
  confirmationCard: {
    backgroundColor: '#2c3e50',
    padding: 20,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 30,
    borderWidth: 2,
    borderColor: '#34495e',
  },
  confirmationText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ecf0f1',
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  cancelButton: {
    backgroundColor: '#7f8c8d',
  },
  acceptButton: {
    backgroundColor: '#27ae60',
  },
  cancelButtonText: {
    color: '#ecf0f1',
    fontSize: 16,
    fontWeight: '600',
  },
  acceptButtonText: {
    color: '#ecf0f1',
    fontSize: 16,
    fontWeight: '600',
  },
});