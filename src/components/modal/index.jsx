import * as Clipboard from 'expo-clipboard';
import { Pressable, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import useStorage from '../../hooks/useStorage';


export function ModalPassword({ password, handleClose }) {
    const { saveItem } = useStorage();

    async function handleCopyPassword() {
        await Clipboard.setStringAsync(password)
        await saveItem('passwords', password);
        alert("Senha copiada para a área de transferência!")

        handleClose();
    }


    async function handleSavePassword() {
        await saveItem('passwords', password);
        alert("Senha salva com sucesso!");
        handleClose();
    }

    return (
        <View style={styles.container}>
            <View style={styles.content}>
                <Text style={styles.title}>Senha gerada</Text>

                <Pressable style={styles.innerPassword} onLongPress={handleCopyPassword}>
                    <Text style={styles.password}>{password}</Text>
                </Pressable>

                <View style={styles.buttonArea}>
                    <TouchableOpacity style={styles.buttonVoltar} onPress={handleClose}>
                        <Text style={styles.buttonTextVoltar}>Voltar</Text>
                    </TouchableOpacity>
                    <TouchableOpacity style={styles.buttonSalve} onPress={handleSavePassword}>
                        <Text style={styles.buttonTextSalve}>Salvar Senha</Text>
                    </TouchableOpacity>
                </View>

            </View >
        </View>
    )


}

const styles = StyleSheet.create({
    container: {
        backgroundColor: "rgba(24,24,24, 0.6)",
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },
    content: {
        backgroundColor: "#fff",
        width: '80%',
        paddingTop: 24,
        paddingBottom: 24,
        borderRadius: 8,
        alignItems: 'center',
        justifyContent: 'center'
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        color: "#000",
        marginBottom: 24
    },
    innerPassword: {
        backgroundColor: "#0e0e0e",
        width: '90%',
        padding: 16,
        borderRadius: 8,
    },
    password: {
        fontSize: 16,
        fontWeight: 'bold',
        color: "#fff",
        textAlign: 'center'
    },
    buttonArea: {
        flexDirection: 'row',
        marginTop: 24,
        width: '90%',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 10,
    },
    buttonVoltar: {
        backgroundColor: "#fff",
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        width: '45%',
        alignItems: 'center',
    },
    buttonTextVoltar: {
        fontSize: 16,
        fontWeight: 'bold',
        color: "#000"
    },
    buttonSalve: {
        backgroundColor: "#392de9",
        flex: 1,
        paddingVertical: 12,
        borderRadius: 8,
        width: '45%',
        alignItems: 'center',
    },
    buttonTextSalve: {
        fontSize: 16,
        fontWeight: 'bold',
        color: "#fff"
    }
}
)