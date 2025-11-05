import Slider from '@react-native-community/slider';
import { useState } from 'react';
import { Image, Modal, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { ModalPassword } from '../../components/modal/index';


let charset = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+~`|}{[]:;?><,./-=";

export function Home() {
    const [size, setSize] = useState(10);
    const [passwordValue, setPasswordValue] = useState("");
    const [modalVisible, setModalVisible] = useState(false)

    function generatePassword() {
        let password = "";
        for (let i = 0, n = charset.length; i < size; i++) {
            password += charset.charAt(Math.floor(Math.random() * n))

        }

        setPasswordValue(password)
        setModalVisible(true)


    }


    return (
        <View style={styles.container}>
            <Image source={require("../../assets/logo.png")}
                style={styles.logo} />

            <Text style={styles.text}>{size} caracteres</Text>

            <View style={styles.area}>
                <Slider
                    style={{ height: 50 }}
                    minimumValue={6}
                    maximumValue={20}
                    value={size}
                    onValueChange={(value) => setSize(parseInt(value))}
                />
            </View>

            <TouchableOpacity style={styles.button} onPress={generatePassword}>
                <Text style={styles.buttonText}>Gerar Senha</Text>
            </TouchableOpacity>

            <Modal visible={modalVisible} animationType='fade' transparent={true}>
                <ModalPassword password={passwordValue} handleClose={() => setModalVisible(false)} />
            </Modal>


        </View>


    );
}


const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f3f3ff',
    },
    logo: {
        marginBottom: 60,

    },
    area: {
        marginTop: 14,
        marginBottom: 14,
        width: '80%',
        backgroundColor: '#fff',
        borderRadius: 8,
        padding: 8,
    },
    button: {
        backgroundColor: '#392de9',
        padding: 16,
        borderRadius: 8,
        width: '80%',
        alignItems: 'center',
        justifyContent: 'center',
        height: 50,
        marginBottom: 18,
    },
    text: {
        fontSize: 30,
        fontWeight: 'bold',
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    }

});
