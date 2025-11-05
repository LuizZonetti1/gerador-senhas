import AsyncStorage from "@react-native-async-storage/async-storage";

const useStorage = () => {

    const getItem = async (key) => {
        try {
            const passswords = await AsyncStorage.getItem(key);
            return passswords ? JSON.parse(passswords) : [];
        } catch (err) {
            console.error('Error getting item from storage', err);
            return [];
        }
    }

    const saveItem = async (key, value) => {
        try {
            let passswords = await getItem(key);

            passswords.push(value);

            await AsyncStorage.setItem(key, JSON.stringify(passswords));
        } catch (error) {
            console.error('Error saving item to storage', error);
        }
    }


    const removeItem = async (key, item) => {
        try {
            let passswords = await getItem(key);

            let myPassswords = passswords.filter(password => password !== item);

            await AsyncStorage.setItem(key, JSON.stringify(myPassswords));

            return myPassswords;

        } catch (error) {
            console.error('Error removing item from storage', error);
        }
    }

    return {
        getItem,
        saveItem,
        removeItem
    }
}

export default useStorage;