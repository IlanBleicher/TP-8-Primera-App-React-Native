import { Text, View, StyleSheet } from "react-native"

const LoginHeader = () => {
    return (
        <View style={styles.header}>
            <Text style={styles.headerText}>Login App (email, password)</Text>
        </View>
    )
}

const styles = StyleSheet.create({
    header: {
        width: '100%',
        backgroundColor: '#7C5CFC',
        paddingVertical: 16,
        paddingTop: 50, // espacio para el status bar
        alignItems: 'center',
    },
    headerText: {
        color: '#fff',
        fontSize: 16,
        fontWeight: '600',
    },
})

export default LoginHeader