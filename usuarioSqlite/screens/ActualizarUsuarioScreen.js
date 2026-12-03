
import React, { useState } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  Platform,
  ActivityIndicator
} from 'react-native';

import {
  useLocalSearchParams,
  router
} from 'expo-router';

import {
  actualizarUsuario as guardarCambios
} from '../services/usuariosService';

export default function ActualizarUsuarioScreen() {
  const params = useLocalSearchParams();

  const id = Array.isArray(params.id)
    ? params.id[0]
    : params.id;

  const nombreInicial = Array.isArray(params.nombre)
    ? params.nombre[0]
    : params.nombre;

  const edadInicial = Array.isArray(params.edad)
    ? params.edad[0]
    : params.edad;

  const [nombre, setNombre] = useState(nombreInicial ?? '');
  const [edad, setEdad] = useState(edadInicial ?? '');
  const [guardando, setGuardando] = useState(false);

  function mostrarMensaje(titulo, mensaje, regresar = false) {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}\n\n${mensaje}`);

      if (regresar) {
        router.back();
      }
    } else {
      Alert.alert(
        titulo,
        mensaje,
        [
          {
            text: 'Aceptar',
            onPress: () => {
              if (regresar) {
                router.back();
              }
            }
          }
        ]
      );
    }
  }

  async function actualizarUsuario() {
    if (guardando) return;

    if (!id) {
      mostrarMensaje(
        'Error',
        'No se recibió el ID del usuario.'
      );
      return;
    }

    try {
      setGuardando(true);

      await guardarCambios(id, nombre, edad);

      mostrarMensaje(
        '¡Actualización exitosa!',
        'Los cambios se guardaron correctamente.',
        true
      );

    } catch (error) {
      mostrarMensaje(
        'Error',
        error.message || 'No se pudieron guardar los cambios.'
      );

      console.error(error);

    } finally {
      setGuardando(false);
    }
  }

  return (
    <SafeAreaView style={styles.container}>

      <Pressable
        style={styles.botonRegresar}
        onPress={() => router.back()}
        disabled={guardando}
      >
        <Text style={styles.textoRegresar}>
          ← Regresar
        </Text>
      </Pressable>

      <Text style={styles.titulo}>
        Actualizar Usuario
      </Text>

      <View style={styles.card}>

        <Text style={styles.label}>
          ID del usuario: {id || 'No recibido'}
        </Text>

        <Text style={styles.label}>
          Nombre
        </Text>

        <TextInput
          style={styles.input}
          value={nombre}
          onChangeText={setNombre}
          placeholder="Nombre"
          editable={!guardando}
        />

        <Text style={styles.label}>
          Edad
        </Text>

        <TextInput
          style={styles.input}
          value={edad}
          onChangeText={setEdad}
          placeholder="Edad"
          keyboardType="numeric"
          editable={!guardando}
        />

        <Pressable
          style={[
            styles.boton,
            guardando && styles.botonDeshabilitado
          ]}
          onPress={actualizarUsuario}
          disabled={guardando}
        >
          {guardando ? (
            <ActivityIndicator color="#1F2937" />
          ) : (
            <Text style={styles.textoBoton}>
              Guardar cambios
            </Text>
          )}
        </Pressable>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    padding: 20,
  },

  botonRegresar: {
    alignSelf: 'flex-start',
    backgroundColor: '#E5E7EB',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    marginBottom: 15,
  },

  textoRegresar: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: 'bold',
  },

  titulo: {
    fontSize: 28,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#1F2937',
    marginBottom: 25,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 25,
    elevation: 5,
  },

  label: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#374151',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#D1D5DB',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 20,
  },

  boton: {
    backgroundColor: '#FACC15',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  botonDeshabilitado: {
    opacity: 0.6,
  },

  textoBoton: {
    color: '#1F2937',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
