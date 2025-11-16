import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
  Alert 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function IngresarFolioScreen({ navigation }) {
  const [folio, setFolio] = useState('');

  const handleContinue = () => {
    if (!folio.trim()) {
      Alert.alert('Error', 'Por favor ingresa tu folio');
      return;
    }

    navigation.navigate('EstatusScreen', { folio: folio.trim() });
  };

  const handleCancel = () => {
    navigation.goBack();
  };

  const handleExit = () => {
    navigation.navigate('Home');
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Ingresa tu folio</Text>
      
      {/* Campo de folio */}
      <View style={styles.folioSection}>
        <View style={styles.iconContainer}>
          <Ionicons name="document-text" size={32} color="#3498db" />
        </View>
        <Text style={styles.label}>Folio:</Text>
        <TextInput
          style={styles.input}
          value={folio}
          onChangeText={setFolio}
          placeholder="Ingresa tu número de folio"
          placeholderTextColor="#999"
          keyboardType="numeric"
          maxLength={10}
        />
        <Text style={styles.hintText}>**** ****</Text>
      </View>

      {/* Botones */}
      <View style={styles.buttonContainer}>
        <TouchableOpacity 
          style={[styles.button, styles.cancelButton]}
          onPress={handleCancel}
        >
          <Ionicons name="close-circle" size={20} color="#ecf0f1" />
          <Text style={styles.buttonText}> Cancelar</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={[styles.button, styles.continueButton]}
          onPress={handleContinue}
        >
          <Ionicons name="arrow-forward" size={20} color="#ecf0f1" />
          <Text style={styles.buttonText}> Continuar</Text>
        </TouchableOpacity>
      </View>

      {/* Botón Salir */}
      <TouchableOpacity 
        style={[styles.button, styles.exitButton]}
        onPress={handleExit}
      >
        <Ionicons name="exit" size={20} color="#ecf0f1" />
        <Text style={styles.buttonText}> Salir</Text>
      </TouchableOpacity>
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
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ecf0f1',
    textAlign: 'center',
    marginBottom: 40,
    marginTop: 20,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  folioSection: {
    backgroundColor: '#34495e',
    borderRadius: 20,
    padding: 30,
    marginBottom: 30,
    width: '100%',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3498db',
  },
  iconContainer: {
    marginBottom: 15,
  },
  label: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#ecf0f1',
    marginBottom: 15,
    textAlign: 'center',
  },
  input: {
    backgroundColor: '#2c3e50',
    borderWidth: 2,
    borderColor: '#5d6d7e',
    borderRadius: 12,
    padding: 15,
    fontSize: 18,
    color: '#ecf0f1',
    width: '100%',
    textAlign: 'center',
    marginBottom: 10,
  },
  hintText: {
    fontSize: 16,
    color: '#bdc3c7',
    fontStyle: 'italic',
    letterSpacing: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 20,
  },
  button: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 5,
    minWidth: 120,
  },
  cancelButton: {
    backgroundColor: '#e74c3c',
    flex: 1,
  },
  continueButton: {
    backgroundColor: '#27ae60',
    flex: 1,
  },
  exitButton: {
    backgroundColor: '#7f8c8d',
    width: '100%',
  },
  buttonText: {
    color: '#ecf0f1',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});