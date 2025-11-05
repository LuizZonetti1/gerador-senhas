import { Ionicons } from '@expo/vector-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Home } from './pages/Home';
import { Passwords } from './pages/Passwords';

const Tab = createBottomTabNavigator();

export function Routes() {
    return (
        <Tab.Navigator>
            <Tab.Screen name="Home" component={Home} options={{
                tabBarShowLabel: false,
                headerShown: false,
                tabBarIcon: ({ color, size }) =>
                    <Ionicons name="home" size={size} color={color} />
            }} />
            <Tab.Screen name="Passwords" component={Passwords} options={{
                tabBarShowLabel: false,
                headerShown: false,
                tabBarIcon: ({ color, size }) =>
                    <Ionicons name="lock-closed" size={size} color={color} />
            }} />
        </Tab.Navigator>
    )
}