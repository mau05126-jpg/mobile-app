import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert
} from 'react-native';
import { sendDetailedReport } from '../services/api';

export default function Contacts({ route, navigation }) {
  const { formData } = route.params;

  const handleConfirmSend = async () => {
    try {
      console.log('📤 Enviando reporte detallado...', formData);
      
      const response = await sendDetailedReport(formData);
      
      if (response.data.success) {
        navigation.navigate('screen', {
          formData: formData,
          location: {
            latitude: formData.latitude,
            longitude: formData.longitude
          }
        });
      }
    } catch (error) {
      console.log('❌ Error enviando reporte:', error);
      Alert.alert('Error', 'No se pudo enviar el reporte. Verifica tu conexión');
    }
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Confirma tu reporte</Text>
      
      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Datos Personales</Text>
        <Text style={styles.infoText}>Nombre: {formData.nombre}</Text>
        <Text style={styles.infoText}>Teléfono: {formData.telefono}</Text>
        <Text style={styles.infoText}>Código Postal: {formData.codigoPostal}</Text>
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Emergencia</Text>
        <Text style={styles.infoText}>Tipo: {formData.tipoEmergencia}</Text>
        {formData.otroTipo && <Text style={styles.infoText}>Especificación: {formData.otroTipo}</Text>}
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.sectionTitle}>Ubicación</Text>
        <Text style={styles.infoText}>
          Lat: {formData.latitude?.toFixed(4)}, Long: {formData.longitude?.toFixed(4)}
        </Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.cancelButton]}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.cancelButtonText}>Corregir</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.confirmButton]}
          onPress={handleConfirmSend}
        >
          <Text style={styles.confirmButtonText}>Confirmar Envío</Text>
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
    marginBottom: 15,
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#3498db',
    marginBottom: 8,
  },
  infoText: {
    fontSize: 14,
    color: '#ecf0f1',
    marginBottom: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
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
  confirmButton: {
    backgroundColor: '#27ae60',
  },
  cancelButtonText: {
    color: '#ecf0f1',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmButtonText: {
    color: '#ecf0f1',
    fontSize: 16,
    fontWeight: '600',
  },
});