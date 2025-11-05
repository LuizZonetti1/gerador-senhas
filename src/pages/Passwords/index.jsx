import { useIsFocused } from "@react-navigation/native";
import { useEffect, useState } from "react";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import useStorage from "../../hooks/useStorage";
import { PasswordItem } from "./components/passworditem";


export function Passwords() {

    const [listPasswords, setListPasswords] = useState([]);
    const focused = useIsFocused();
    const { getItem, removeItem } = useStorage();


    useEffect(() => {
        async function loadPasswords() {
            const passwords = await getItem("passwords");
            setListPasswords(passwords || []);
        }

        loadPasswords();
    }, [focused]);

    function handleDeletePassword(item) {
        async function deletePassword() {
            const updatedPasswords = await removeItem("passwords", item);
            setListPasswords(updatedPasswords || []);
        }

        deletePassword();
    }

    return (
        <SafeAreaView style={{ flex: 1 }}>
            <View style={styles.Header}>
                <Text style={styles.title}>Minhas senhas</Text>
            </View>

            <View style={styles.content}>
                <FlatList style={{ flex: 1, paddingTop: 14 }}
                    data={listPasswords} keyExtractor={(item) => String(item)}
                    renderItem={({ item }) => <PasswordItem data={item} removePassword={ () => handleDeletePassword(item)} />} />
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
    Header: {
        backgroundColor: '#392de9',
        paddingBottom: 14,
        paddingTop: 58,
        paddingLeft: 14,
        paddingRight: 14,
    },
    title: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
    content: {
        flex: 1,
        padding: 14,
    }

})