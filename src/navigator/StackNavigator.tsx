import { createStackNavigator } from '@react-navigation/stack';
import { Pantalla1Screen } from '../screens/Pantalla1Screen';
import { Pantalla2Screen } from '../screens/Pantalla2Screen';
import { Pantalla3Screen } from '../screens/Pantalla3Screen';
import { PersonaScreen } from '../screens/PersonaScreen';
import { Persona2Screen } from '../screens/Persona2Screen';

//Agregar el siguiente bloque de código si se trabaja con Props de navegación
//type, interface, class
export type RootStackParams =
    {
        Pantalla1: undefined;
        Pantalla2: undefined;
        Pantalla3: undefined;
        Persona: { id: number; nombre: string; apellido: string };
        Persona2: { id: number; nombre: string; apellido: string };
    }

const Stack = createStackNavigator<RootStackParams>();

export const StackNavigator = () => {
    return (
        <Stack.Navigator /*initialRouteName='Pantalla2'*/
            screenOptions={{
                cardStyle: {
                    backgroundColor: 'white'
                },
                headerShown: true,
                headerStyle: {
                    elevation: 5
                }
            }}
        >
            <Stack.Screen name="Pantalla1" options={{ title: "Home", headerShown: false }} component={Pantalla1Screen} />
            <Stack.Screen name="Pantalla2" component={Pantalla2Screen} />
            <Stack.Screen name="Pantalla3" options={{ headerShown: false }} component={Pantalla3Screen} />
            <Stack.Screen name="Persona" component={PersonaScreen} />
            <Stack.Screen name="Persona2" component={Persona2Screen} />
        </Stack.Navigator>
    );
}