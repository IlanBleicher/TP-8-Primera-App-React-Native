import React, { useState } from 'react';
import { TouchableOpacity, TextInput, Image, Text, View, StyleSheet } from "react-native";

const FormularioLogin = ({ verificarContrasenia }) => {
    const imgLocal = require('../../../assets/logoCoca.png');
    const [mail, setMail] = useState("");
    const [password, setPassword] = useState("");

    return (
        <View style={styles.formContainer}>
            <View style={styles.logoContainer}>
                <Image source={imgLocal} style={styles.logo} />
            </View>

            <TextInput
                value={mail}
                placeholder="holaFlecha-dev@como.estas?"
                placeholderTextColor="#9a8fd9"
                onChangeText={setMail}
                style={styles.input}
                autoCapitalize="none"
            />
            <TextInput
                value={password}
                placeholder="•••••••"
                placeholderTextColor="#9a8fd9"
                onChangeText={setPassword}
                secureTextEntry
                style={styles.input}
            />

            <TouchableOpacity
                style={styles.button}
                onPress={() => verificarContrasenia(mail, password)}
            >
                <Text style={styles.buttonText}>INGRESAR</Text>
            </TouchableOpacity>

            <Text style={styles.link}>Olvidaste la clave?</Text>
            <Text style={styles.link}>Crear Cuenta</Text>
        </View>
    );
};

const styles = StyleSheet.create({
    formContainer: {
        width: '100%',
        paddingHorizontal: 24,
        paddingTop: 24,
        alignItems: 'center',
        backgroundColor: '#fff',
        flex: 1,
    },
    logoContainer: {
        width: '100%',
        backgroundColor: '#fff',
        borderRadius: 4,
        paddingVertical: 24,
        alignItems: 'center',
        marginBottom: 24,
        // sombrita suave como en la captura
        shadowColor: '#000',
        shadowOpacity: 0.05,
        shadowRadius: 4,
        elevation: 1,
    },
    logo: {
        width: 220,
        height: 90,
        resizeMode: 'contain',
    },
    input: {
        width: '100%',
        borderWidth: 1,
        borderColor: '#7C5CFC',
        borderRadius: 6,
        paddingVertical: 12,
        paddingHorizontal: 14,
        marginBottom: 14,
        fontSize: 15,
        color: '#333',
    },
    button: {
        width: '100%',
        backgroundColor: '#7C5CFC',
        borderRadius: 6,
        paddingVertical: 14,
        alignItems: 'center',
        marginTop: 6,
        marginBottom: 18,
    },
    buttonText: {
        color: '#fff',
        fontSize: 15,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    link: {
        marginTop: 8,
        color: '#333',
        fontSize: 14,
    }
});

export default FormularioLogin;