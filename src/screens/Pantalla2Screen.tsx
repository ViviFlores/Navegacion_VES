import React from 'react';
import { Button, Text, View } from 'react-native';
import { styles } from '../theme/appTheme';
import { CommonActions, useNavigation } from '@react-navigation/native';

interface Persona {
    id: number;
    nombre: string;
    apellido: string;
}

//Navegación por hooks de navegación
export const Pantalla2Screen = () => {
    const navigation = useNavigation();
    //Crear objeto
    const persona: Persona = {
        id: 3,
        nombre: 'Carlos',
        apellido: 'Aguas'
    }

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Pantalla 2 Screen</Text>
            <Button title="Ir pantalla 3"
                onPress={() => navigation.dispatch(CommonActions.navigate({ name: 'Pantalla3', params: persona }))} />
        </View>
    )
}
