import { StackScreenProps } from '@react-navigation/stack';
import React from 'react';
import { Button, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../theme/appTheme';
import { RootStackParams } from '../navigator/StackNavigator';

//Navegación por props de StackNavigator
type Props = StackScreenProps<RootStackParams, 'Pantalla1'>;

//Interface para el objeto persona
interface Persona {
    id: number;
    nombre: string;
    apellido: string;
}

export const Pantalla1Screen = ({ navigation }: Props) => {
    //console.log(props.navigation);
    const persona: Persona = {
        id: 1,
        nombre: 'Viviana',
        apellido: 'Flores'
    }

    const persona2: Persona = {
        id: 2,
        nombre: 'Ariel',
        apellido: 'Ron'
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Pantalla 1 Screen</Text>
            <Button title="Ir pantalla 2"
                onPress={() => navigation.navigate('Pantalla2')} />

            <Text>Navegar con parámetros</Text>

            <View style={{ flexDirection: 'row' }}>
                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('Persona', persona)}>
                    <Text style={styles.buttonText}>Viviana</Text>
                </TouchableOpacity>

                <TouchableOpacity
                    style={styles.button}
                    onPress={() => navigation.navigate('Persona2', persona2)}>
                    <Text style={styles.buttonText}>Ariel</Text>
                </TouchableOpacity>
            </View>
        </View>
    )
}


