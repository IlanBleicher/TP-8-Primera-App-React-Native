import React, { useState } from 'react';
import { Button, TextInput, Image, Text, View, StyleSheet } from "react-native";

const FormularioLogin = ({ verificarContrasenia }) => {
    const imgLocal = require('../../../assets/logoCoca.png');
    const [mail, setMail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <View style={styles.formContainer}>
            <Image source={imgLocal} style={styles.logo} />

            <TextInput
                value={mail}
                placeholder="Ingrese su email"
                onChangeText={setMail}
                style={styles.input}
            />
            <TextInput
                value={password}
                placeholder="Ingrese su password"
                onChangeText={setPassword}
                style={styles.input}
            />

            <Button
                title='Ingresar'
                onPress={() => verificarContrasenia(mail, password)}
            />

            <Text style={styles.link}>¿Olvidaste la clave?</Text>
            <Text style={styles.link}>Crear cuenta</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    formContainer: {
        width: '100%',
        padding: 20,
        alignItems: 'center',
    },
    logo: {
        width: 200,
        height: 100,
        resizeMode: 'contain',
        marginBottom: 20,
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#ccc',
        padding: 10,
        marginBottom: 15,
        borderRadius: 5,
    },
    link: {
        marginTop: 15,
        color: 'blue',
    }
});

export default FormularioLogin;