import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Alert } from 'react-native';
import FormularioLogin from './src/components/formularioLogin';
import { SafeAreaView } from 'react-native-web';
import LoginHeader from './src/components/loginHeader';

export default function App() {

  const email = "1234@gmail.com"
  const contrasenia = "1234"

  const verificarContrasenia = (mail, password) => {
    if (mail === email && password === contrasenia) {
      Alert.alert('Mensaje de exito')
      alert('Mensaje de exito')
    }
    else {
      Alert.alert('Usuario o contraseña incorrectos, vuelva a intentar')
      alert('Usuario o contraseña incorrectos, vuelva a intentar')
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <LoginHeader/>
      <FormularioLogin verificarContrasenia={verificarContrasenia} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
