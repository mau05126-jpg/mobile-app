import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView, 
  Alert,
  Image 
} from 'react-native';
import * as Location from 'expo-location';
import { Ionicons } from '@expo/vector-icons';

export default function EmergencyReport({ navigation }) {
  const [location, setLocation] = useState(null);
  const [form, setForm] = useState({
    user_id: 1,
    nombre: '',
    telefono: '',
    codigoPostal: '',
    tipoEmergencia: '',
    otroTipo: '',
    people_count: '',
    specific_needs: ''
  });

  const emergencyTypes = [
    { 
      id: 'huracan', 
      name: 'Huracán', 
      icon: require('../../assets/images/huracan(3).png')
    },
    { 
      id: 'terremoto', 
      name: 'Terremoto', 
      icon: require('../../assets/images/terremoto.png')
    },
    { 
      id: 'incendio', 
      name: 'Incendio', 
      icon: require('../../assets/images/incendio-en-la-casa.png')
    },
    { 
      id: 'deslave', 
      name: 'Deslave', 
      icon: require('../../assets/images/deslizamiento-de-tierra.png')
    },
    { 
      id: 'inundacion', 
      name: 'Inundacion', 
      icon: require('../../assets/images/inundacion-repentina.png')
    },
    { 
      id: 'otro', 
      name: 'Otro', 
      icon: require('../../assets/images/signo-de-interrogacion.png')
    }
  ];

  useEffect(() => {
    getLocation();
  }, []);

  const getLocation = async () => {
    try {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permiso denegado', 'Necesitamos tu ubicación para enviar ayuda');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocation(location.coords);
    } catch (error) {
      Alert.alert('Error', 'No se pudo obtener la ubicación');
    }
  };

  const handleEmergencySelect = (emergencyType) => {
    setForm({...form, tipoEmergencia: emergencyType.name});
  };

  const handleContinue = () => {
    if (!form.nombre || !form.telefono || !form.tipoEmergencia) {
      Alert.alert('Error', 'Por favor completa todos los campos obligatorios');
      return;
    }

    if (form.tipoEmergencia === 'Otro' && !form.otroTipo) {
      Alert.alert('Error', 'Por favor especifica el tipo de emergencia');
      return;
    }

    navigation.navigate('Contacts', {
      formData: {
        ...form,
        latitude: location?.latitude,
        longitude: location?.longitude,
        people_count: parseInt(form.people_count) || 1
      }
    });
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Ingresa tus datos</Text>
      
      {/* CONTENEDOR PARA LOS TRES CAMPOS SUPERIORES */}
      <View style={styles.topFieldsContainer}>
        <View style={styles.fieldContainer}>
          <View style={styles.iconContainer}>
            <Ionicons name="person" size={24} color="#3498db" />
          </View>
          <Text style={styles.label}></Text>
          <TextInput
            style={styles.input}
            value={form.nombre}
            onChangeText={(text) => setForm({...form, nombre: text})}
            placeholder="Ingresa tu nombre"
            placeholderTextColor="#999"
          />
        </View>

        <View style={styles.fieldContainer}>
          <View style={styles.iconContainer}>
            <Ionicons name="call" size={24} color="#3498db" />
          </View>
          <Text style={styles.label}></Text>
          <TextInput
            style={styles.input}
            value={form.telefono}
            onChangeText={(text) => setForm({...form, telefono: text})}
            placeholder="Ingresa tu teléfono"
            placeholderTextColor="#999"
            keyboardType="phone-pad"
          />
        </View>

        <View style={styles.fieldContainer}>
          <View style={styles.iconContainer}>
            <Ionicons name="location" size={24} color="#3498db" />
          </View>
          <Text style={styles.label}></Text>
          <TextInput
            style={styles.input}
            value={form.codigoPostal}
            onChangeText={(text) => setForm({...form, codigoPostal: text})}
            placeholder="Código postal"
            placeholderTextColor="#999"
            keyboardType="numeric"
          />
        </View>
      </View>
      
      <View style={styles.emergencySection}>
        <View style={styles.sectionHeader}>
          <View style={styles.emergencyIconContainer}>
            <Ionicons name="warning" size={24} color="#e74c3c" />
          </View>
          <Text style={styles.sectionLabel}>Selecciona una de las opciones:</Text>
        </View>
        
        <View style={styles.emergencyGrid}>
          {emergencyTypes.map((emergency) => (
            <TouchableOpacity
              key={emergency.id}
              style={[
                styles.emergencyButton,
                form.tipoEmergencia === emergency.name && styles.emergencyButtonSelected
              ]}
              onPress={() => handleEmergencySelect(emergency)}
            >
              {/* CAMBIO: Image en lugar de Text para emoji */}
              <Image 
                source={emergency.icon} 
                style={styles.emergencyIcon}
                resizeMode="contain"
              />
              <Text style={[
                styles.emergencyText,
                form.tipoEmergencia === emergency.name && styles.emergencyTextSelected
              ]}>
                {emergency.name}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
      
      {/* Campo para "Otro" tipo */}
      {form.tipoEmergencia === 'Otro' && (
        <View style={styles.otherFieldContainer}>
          <View style={styles.iconContainer}>
            <Ionicons name="create" size={24} color="#3498db" />
          </View>
          <Text style={styles.label}>Menciona cual</Text>
          <TextInput
            style={styles.input}
            value={form.otroTipo}
            onChangeText={(text) => setForm({...form, otroTipo: text})}
            placeholder="Especifica el tipo de emergencia"
            placeholderTextColor="#999"
          />
        </View>
      )}

      {/* INFORMACIÓN DE UBICACIÓN */}
      <View style={styles.locationInfo}>
        <View style={styles.locationIconContainer}>
          <Ionicons name="navigate" size={20} color="#3498db" />
        </View>
        <Text style={styles.locationText}>
          Ubicación: {location ? 
            `Activada (${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)})` : 
            'Obteniendo ubicación...'}
        </Text>
      </View>

      {/* BOTONES */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.cancelButton]}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={20} color="#ecf0f1" />
          <Text style={styles.cancelButtonText}> Cancelar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.continueButton]}
          onPress={handleContinue}
        >
          <Ionicons name="arrow-forward" size={20} color="#ecf0f1" />
          <Text style={styles.continueButtonText}> Continuar</Text>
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
  // CONTENEDOR PARA LOS 3 CAMPOS SUPERIORES
  topFieldsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
  },
  fieldContainer: {
    flex: 1,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  iconContainer: {
    marginBottom: 8,
    backgroundColor: '#34495e',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3498db',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    color: '#ecf0f1',
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#34495e',
    borderWidth: 1,
    borderColor: '#5d6d7e',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#ecf0f1',
    width: '100%',
    textAlign: 'center',
  },
  // SECCIÓN DE EMERGENCIA
  emergencySection: {
    marginBottom: 25,
  },
  sectionHeader: {
    alignItems: 'center',
    marginBottom: 15,
  },
  emergencyIconContainer: {
    marginBottom: 8,
    backgroundColor: '#34495e',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#e74c3c',
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#ecf0f1',
    textAlign: 'center',
  },
  // CAMPO "OTRO"
  otherFieldContainer: {
    alignItems: 'center',
    marginBottom: 25,
    marginHorizontal: '20%',
  },
  // ESTILOS PARA EMERGENCY GRID
  emergencyGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  emergencyButton: {
    width: '48%',
    backgroundColor: '#34495e',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  emergencyButtonSelected: {
    backgroundColor: '#2980b9',
    borderColor: '#3498db',
    transform: [{ scale: 1.02 }],
  },
  // CAMBIO: Estilo para imágenes en lugar de emojis
  emergencyIcon: {
    width: 40,
    height: 40,
    marginBottom: 8,
  },
  emergencyText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#ecf0f1',
    textAlign: 'center',
  },
  emergencyTextSelected: {
    color: '#ffffff',
    fontWeight: 'bold',
  },
  locationInfo: {
    backgroundColor: '#34495e',
    padding: 15,
    borderRadius: 8,
    marginBottom: 20,
    borderLeftWidth: 4,
    borderLeftColor: '#3498db',
    flexDirection: 'row',
    alignItems: 'center',
  },
  locationIconContainer: {
    marginRight: 10,
  },
  locationText: {
    fontSize: 14,
    color: '#ecf0f1',
    fontWeight: '500',
    flex: 1,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    marginBottom: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 5,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  cancelButton: {
    backgroundColor: '#7f8c8d',
  },
  continueButton: {
    backgroundColor: '#e74c3c',
  },
  cancelButtonText: {
    color: '#ecf0f1',
    fontSize: 16,
    fontWeight: '600',
  },
  continueButtonText: {
    color: '#ecf0f1',
    fontSize: 16,
    fontWeight: '600',
  },
});