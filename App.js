import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from './src/screens/HomeScreen';
import EmergencyReport from './src/screens/EmergencyReport';
import Contacts from './src/screens/Contacts';
import SuccessScreen from './src/screens/screen'; // ← CORREGIDO: 'SuccessScreen' no 'screen'

// Agrega estas importaciones
import IngresarFolioScreen from './src/screens/IngresarFolioScreen';
import EstatusScreen from './src/screens/EstatusScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen 
          name="Home" 
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        
        <Stack.Screen 
          name="EmergencyReport" 
          component={EmergencyReport}
          options={{ 
            title: 'Reportar Emergencia',
            headerStyle: {
              backgroundColor: '#2c3e50',
            },
            headerTintColor: '#fff',
          }}
        />
        
        <Stack.Screen 
          name="Contacts" 
          component={Contacts}
          options={{ 
            title: 'Confirmación',
            headerStyle: {
              backgroundColor: '#2c3e50',
            },
            headerTintColor: '#fff',
          }}
        />
        
        {/* NUEVAS PANTALLAS PARA VER ESTATUS */}
        <Stack.Screen 
          name="IngresarFolioScreen" 
          component={IngresarFolioScreen}
          options={{ 
            title: 'Consultar Folio',
            headerStyle: {
              backgroundColor: '#2c3e50',
            },
            headerTintColor: '#fff',
          }}
        />

        <Stack.Screen 
          name="EstatusScreen" 
          component={EstatusScreen}
          options={{ 
            title: 'Estatus del Reporte',
            headerStyle: {
              backgroundColor: '#2c3e50',
            },
            headerTintColor: '#fff',
          }}
        />
        
        {/* PANTALLA DE ÉXITO - CORREGIDO EL NOMBRE */}
        <Stack.Screen 
          name="screen"  // ← CORREGIDO: 'SuccessScreen' no 'screen'
          component={SuccessScreen}
          options={{ 
            title: 'Operación Exitosa',
            headerStyle: {
              backgroundColor: '#2c3e50',
            },
            headerTintColor: '#fff',
          }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}