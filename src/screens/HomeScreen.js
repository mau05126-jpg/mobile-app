import React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  TouchableOpacity, 
  StatusBar, 
  Image,
  ScrollView 
} from 'react-native';

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#2c3e50" />
      
      <View style={styles.header}>
        <Text style={styles.title}>CENTRO DE</Text>
        <Text style={styles.title}>ASISTENCIA</Text>
      </View>

      <View style={styles.content}>
        
        <View style={styles.logoContainer}>
          <Image 
            source={require('../../assets/images/casa.png')}
            style={styles.logo}
            resizeMode="contain"
          />
        </View>

        <View style={styles.buttonsContainer}>
          
          {/* BOTÓN NECESITO AYUDA CON IMAGEN */}
          <TouchableOpacity 
            style={[styles.button, styles.helpButton]}
            onPress={() => navigation.navigate('EmergencyReport')}
          >
            <View style={styles.buttonContent}>
              <Image 
                source={require('../../assets/images/sos.png')}
                style={styles.buttonIcon}
              />
              <Text style={styles.buttonText}>Necesito ayuda</Text>
            </View>
          </TouchableOpacity>

          {/* BOTÓN VER ESTATUS CON IMAGEN */}
          <TouchableOpacity 
            style={[styles.button, styles.statusButton]}
            onPress={() => navigation.navigate('IngresarFolioScreen')}
          >
            <View style={styles.buttonContent}>
              <Image 
                source={require('../../assets/images/correcto.png')}
                style={styles.buttonIcon}
              />
              <Text style={styles.buttonText}>Ver estatus</Text>
            </View>
          </TouchableOpacity>

          {/* BOTÓN SALIR CON IMAGEN */}
          <TouchableOpacity 
            style={[styles.button, styles.exitButton]}
            onPress={() => {/* Lógica para salir */}}
          >
            <View style={styles.buttonContent}>
              <Image 
                source={require('../../assets/images/cerrar-sesion.png')}
                style={styles.buttonIcon}
              />
              <Text style={styles.buttonText}>Salir</Text>
            </View>
          </TouchableOpacity>

        </View>

      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#2c3e50',
  },
  header: {
    backgroundColor: '#34495e',
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: '#1abc9c',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ecf0f1',
    textAlign: 'center',
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    lineHeight: 35,
  },
  content: {
    flex: 1,
    padding: 25,
    justifyContent: 'space-between',
  },
  logoContainer: {
    alignItems: 'center',
    marginVertical: 40,
  },
  logo: {
    width: 180,
    height: 180,
  },
  buttonsContainer: {
    marginBottom: 40,
  },
  button: {
    paddingVertical: 22,
    paddingHorizontal: 25,
    borderRadius: 15,
    marginVertical: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8,
    minHeight: 65,
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonIcon: {
    width: 24,
    height: 24,
    marginRight: 10,
  },
  helpButton: {
    backgroundColor: '#e74c3c',
  },
  statusButton: {
    backgroundColor: '#27ae60',
  },
  exitButton: {
    backgroundColor: '#7f8c8d',
  },
  buttonText: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});