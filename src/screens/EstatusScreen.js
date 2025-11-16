import React from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  StyleSheet, 
  ScrollView,
  Image 
} from 'react-native';
import { Ionicons, MaterialIcons, FontAwesome5 } from '@expo/vector-icons';

export default function EstatusScreen({ navigation, route }) {
  const { folio } = route.params || { folio: '0001' };

  const handleExit = () => {
    navigation.navigate('Home');
  };

  const seguimientos = [
    { 
      fecha: '10-10-2025 04:30', 
      evento: 'El kit salió del centro de acopio.',
      estado: 'completado',
      icono: 'checkmark-circle',
      color: '#e74c3c' 
    },
    { 
      fecha: '10-10-2025 05:30', 
      evento: 'El kit se encuentra a medio trayecto',
      estado: 'en-proceso',
      icono: 'time',
      color: '#f39c12' 
    },
    { 
      fecha: '10-10-2025 06:00', 
      evento: 'El kit fue entregado en (19.6757, -99.8015)',
      estado: 'pendiente',
      icono: 'hourglass',
      color: '#27ae60'
    }
  ];

  const getEstadoStyles = (estado) => {
    switch(estado) {
      case 'completado':
        return { backgroundColor: '#e74c3c', borderColor: '#c0392b' };
      case 'en-proceso':
        return { backgroundColor: '#f39c12', borderColor: '#e67e22' };
      case 'pendiente':
        return { backgroundColor: '#27ae60', borderColor: '#229954' };
      default:
        return { backgroundColor: '#95a5a6', borderColor: '#7f8c8d' };
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.title}>Estatus</Text>
      
      {/* Información del folio */}
      <View style={styles.folioSection}>
        <View style={styles.sectionHeader}>
          <Ionicons name="document-text" size={24} color="#3498db" />
          <Text style={styles.sectionTitle}>Seguimiento No. :</Text>
        </View>
        <View style={styles.folioContainer}>
          <Text style={styles.folioText}>{folio}</Text>
        </View>
      </View>

      {/* LOS TRES ICONOS DE PROCESO DE ENTREGA */}
      <View style={styles.procesoEntrega}>
        {/* Icono 1: Casa/Centro de acopio - ROJO */}
        <View style={styles.iconoProceso}>
          <View style={[styles.iconoCircle, { backgroundColor: '#e74c3c' }]}>
            <FontAwesome5 name="warehouse" size={30} color="#fff" />
          </View>
          <Text style={styles.iconoText}>Centro{"\n"}de acopio</Text>
        </View>

        {/* Línea conectadora */}
        <View style={styles.connectorLine} />

        {/* Icono 2: IMAGEN DE DRON - NARANJA (REEMPLAZADO) */}
        <View style={styles.iconoProceso}>
          <View style={[styles.iconoCircle, { backgroundColor: '#f39c12' }]}>
            <Image 
              source={require('../../assets/images/drone.png')} // Cambia por la ruta de tu imagen
              style={styles.droneImage}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.iconoText}>En{"\n"}transporte</Text>
        </View>

        {/* Línea conectadora */}
        <View style={styles.connectorLine} />

        {/* Icono 3: Paquete/Entrega - VERDE */}
        <View style={styles.iconoProceso}>
          <View style={[styles.iconoCircle, { backgroundColor: '#27ae60' }]}>
            <MaterialIcons name="local-shipping" size={30} color="#fff" />
          </View>
          <Text style={styles.iconoText}>Entrega{"\n"}final</Text>
        </View>
      </View>

      {/* Línea divisoria */}
      <View style={styles.divider} />

      {/* Seguimientos */}
      <View style={styles.seguimientoSection}>
        <View style={styles.sectionHeader}>
          <Ionicons name="list" size={24} color="#3498db" />
          <Text style={styles.sectionTitle}>Seguimiento</Text>
        </View>
        
        {seguimientos.map((item, index) => (
          <View key={index} style={[
            styles.seguimientoItem,
            styles[`estado-${item.estado}`]
          ]}>
            {/* Icono del estado */}
            <View style={[styles.estadoIcon, { backgroundColor: item.color }]}>
              <Ionicons name={item.icono} size={20} color="#fff" />
            </View>
            
            {/* Línea conectora (excepto para el último) */}
            {index < seguimientos.length - 1 && (
              <View style={[styles.connectorLineVertical, { backgroundColor: item.color }]} />
            )}
            
            {/* Contenido del seguimiento */}
            <View style={styles.seguimientoContent}>
              <View style={styles.fechaContainer}>
                <Ionicons name="calendar" size={14} color="#bdc3c7" />
                <Text style={styles.seguimientoFecha}>{item.fecha}</Text>
              </View>
              <Text style={styles.seguimientoEvento}>{item.evento}</Text>
              
              {/* Badge de estado */}
              <View style={[styles.estadoBadge, getEstadoStyles(item.estado)]}>
                <Text style={styles.estadoText}>
                  {item.estado === 'completado' ? '✅ Completado' : 
                   item.estado === 'en-proceso' ? '🔄 En proceso' : 
                   '⏳ Pendiente'}
                </Text>
              </View>
            </View>
          </View>
        ))}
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
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#ecf0f1',
    textAlign: 'center',
    marginBottom: 30,
    marginTop: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  folioSection: {
    backgroundColor: '#34495e',
    borderRadius: 15,
    padding: 20,
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#ecf0f1',
    marginLeft: 10,
  },
  folioContainer: {
    backgroundColor: '#2c3e50',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
  },
  folioText: {
    fontSize: 32,
    color: '#f39c12',
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  // ESTILOS PARA EL PROCESO DE ENTREGA CON ICONOS
  procesoEntrega: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#34495e',
    borderRadius: 15,
    padding: 25,
    marginBottom: 20,
  },
  iconoProceso: {
    alignItems: 'center',
    flex: 1,
  },
  iconoCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  // ESTILO PARA LA IMAGEN DEL DRON
  droneImage: {
    width: 35,  // Ajusta según el tamaño de tu imagen
    height: 35, // Ajusta según el tamaño de tu imagen
  },
  iconoText: {
    fontSize: 12,
    color: '#ecf0f1',
    fontWeight: '600',
    textAlign: 'center',
    lineHeight: 14,
  },
  connectorLine: {
    flex: 1,
    height: 2,
    backgroundColor: '#3498db',
    marginHorizontal: 5,
  },
  divider: {
    height: 2,
    backgroundColor: '#5d6d7e',
    marginVertical: 25,
    width: '100%',
  },
  // ... (el resto de los estilos se mantiene igual)
  seguimientoSection: {
    backgroundColor: '#34495e',
    borderRadius: 15,
    padding: 20,
    marginBottom: 30,
  },
  seguimientoItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
    position: 'relative',
  },
  estadoIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
    zIndex: 2,
  },
  connectorLineVertical: {
    position: 'absolute',
    left: 20,
    top: 40,
    width: 2,
    height: '100%',
    zIndex: 1,
  },
  seguimientoContent: {
    flex: 1,
    backgroundColor: '#2c3e50',
    padding: 15,
    borderRadius: 10,
    borderLeftWidth: 4,
  },
  fechaContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  seguimientoFecha: {
    fontSize: 14,
    color: '#3498db',
    fontWeight: '600',
    marginLeft: 5,
  },
  seguimientoEvento: {
    fontSize: 14,
    color: '#ecf0f1',
    lineHeight: 18,
    marginBottom: 10,
  },
  estadoBadge: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 15,
    alignSelf: 'flex-start',
    borderWidth: 1,
  },
  estadoText: {
    fontSize: 12,
    color: '#fff',
    fontWeight: 'bold',
  },
  button: {
    flexDirection: 'row',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
  },
  exitButton: {
    backgroundColor: '#7f8c8d',
  },
  buttonText: {
    color: '#ecf0f1',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 5,
  },
});