
import React, { useState, useCallback } from 'react';

import {
  SafeAreaView,
  View,
  Text,
  FlatList,
  StyleSheet,
  Pressable,
  Alert,
  Platform,
  ActivityIndicator
} from 'react-native';

import {
  router,
  useFocusEffect
} from 'expo-router';

import {
  consultarUsuarios,
  eliminarUsuario
} from '../services/usuariosService';

export default function ConsultaUsuariosScreen() {
  const [usuarios, setUsuarios] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [eliminando, setEliminando] = useState(false);

  // Mostrar alertas en navegador y dispositivos móviles
  function mostrarMensaje(titulo, mensaje) {
    if (Platform.OS === 'web') {
      window.alert(`${titulo}\n\n${mensaje}`);
    } else {
      Alert.alert(titulo, mensaje);
    }
  }

  // Consultar usuarios
  const cargarUsuarios = useCallback(async () => {
    try {
      setCargando(true);

      const datos = await consultarUsuarios();

      setUsuarios(datos);

    } catch (error) {
      mostrarMensaje(
        'Error',
        'No se pudieron consultar los usuarios.'
      );

      console.error(error);

    } finally {
      setCargando(false);
    }
  }, []);

  // Recargar cuando se abre la pantalla
  useFocusEffect(
    useCallback(() => {
      cargarUsuarios();
    }, [cargarUsuarios])
  );

  // Abrir actualización
  function irActualizar(item) {
    router.push({
      pathname: '/actualiza',
      params: {
        id: String(item.id),
        nombre: item.nombre,
        edad: String(item.edad)
      }
    });
  }

  // Abrir detalles
  function irDetalle(item) {
    router.push({
      pathname: '/detalle',
      params: {
        id: String(item.id),
        nombre: item.nombre,
        edad: String(item.edad)
      }
    });
  }

  // Ejecutar eliminación
  async function ejecutarEliminar(id) {
    if (eliminando) return;

    try {
      setEliminando(true);

      const resultado = await eliminarUsuario(id);

      if (resultado === 0) {
        mostrarMensaje(
          'Aviso',
          'No se encontró el usuario para eliminar.'
        );

        await cargarUsuarios();
        return;
      }

      // Actualizar lista después de eliminar
      const datosActualizados = await consultarUsuarios();
      setUsuarios(datosActualizados);

      mostrarMensaje(
        'Eliminación exitosa',
        'El usuario se eliminó correctamente.'
      );

    } catch (error) {
      mostrarMensaje(
        'Error',
        error.message || 'No se pudo eliminar el usuario.'
      );

      console.error(error);

    } finally {
      setEliminando(false);
    }
  }

  // Confirmar eliminación
  function confirmarEliminar(id, nombre) {
    if (eliminando) return;

    const mensaje =
      `¿Estás segura de que deseas eliminar a ${nombre}?`;

    if (Platform.OS === 'web') {
      const confirmar = window.confirm(mensaje);

      if (confirmar) {
        ejecutarEliminar(id);
      }

      return;
    }

    Alert.alert(
      'Eliminar usuario',
      mensaje,
      [
        {
          text: 'Cancelar',
          style: 'cancel'
        },
        {
          text: 'Eliminar',
          style: 'destructive',
          onPress: () => ejecutarEliminar(id)
        }
      ]
    );
  }

  // Tarjeta de usuario
  const renderTarjeta = ({ item }) => (
    <View style={styles.card}>

      <Pressable onPress={() => irDetalle(item)}>
        <Text style={styles.nombre}>
          {item.nombre}
        </Text>

        <View style={styles.linea} />

        <Text style={styles.info}>
          ID: {item.id}
        </Text>

        <Text style={styles.info}>
          Edad: {item.edad} años
        </Text>

        <Text style={styles.verDetalle}>
          Ver detalles
        </Text>
      </Pressable>

      <Pressable
        style={styles.botonActualizar}
        onPress={() => irActualizar(item)}
        disabled={eliminando}
      >
        <Text style={styles.textoActualizar}>
          Actualizar usuario
        </Text>
      </Pressable>

      <Pressable
        style={styles.botonEliminar}
        onPress={() => confirmarEliminar(item.id, item.nombre)}
        disabled={eliminando}
      >
        <Text style={styles.textoEliminar}>
          {eliminando ? 'Eliminando...' : 'Eliminar usuario'}
        </Text>
      </Pressable>

    </View>
  );

  return (
    <SafeAreaView style={styles.container}>

      <Pressable
        style={styles.botonRegresar}
        onPress={() => router.back()}
      >
        <Text style={styles.textoRegresar}>
          ← Regresar
        </Text>
      </Pressable>

      <Text style={styles.titulo}>
        Lista de Usuarios
      </Text>

      {cargando ? (
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={styles.cargando}
        />
      ) : (
        <FlatList
          data={usuarios}
          keyExtractor={(item) => String(item.id)}
          renderItem={renderTarjeta}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.lista}
          onRefresh={cargarUsuarios}
          refreshing={cargando}
          ListEmptyComponent={
            <Text style={styles.mensaje}>
              No hay usuarios registrados.
            </Text>
          }
        />
      )}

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
    marginBottom: 20,
  },

  lista: {
    paddingBottom: 30,
  },

  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 18,
    marginBottom: 15,
    elevation: 4,
    shadowColor: '#000',
    shadowOpacity: 0.15,
    shadowRadius: 5,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  nombre: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },

  linea: {
    height: 1,
    backgroundColor: '#E5E7EB',
    marginVertical: 10,
  },

  info: {
    fontSize: 16,
    color: '#4B5563',
    marginBottom: 5,
  },

  verDetalle: {
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 10,
  },

  botonActualizar: {
    backgroundColor: '#FACC15',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 15,
  },

  textoActualizar: {
    color: '#1F2937',
    fontSize: 15,
    fontWeight: 'bold',
  },

  botonEliminar: {
    backgroundColor: '#DC2626',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },

  textoEliminar: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  mensaje: {
    textAlign: 'center',
    color: '#6B7280',
    fontSize: 16,
    marginTop: 30,
  },

  cargando: {
    marginTop: 30,
  },
});
