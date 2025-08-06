import React from 'react';
import { Button, Text, View } from 'react-native';
import { styles } from '../theme/appTheme';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../navigator/StackNavigator';
import { useRoute } from '@react-navigation/native';

//Navegación por props de StackNavigator
type Props = StackScreenProps<RootStackParams, 'Pantalla3'>;

//Interface para el objeto persona (parámetro de navegación)
interface RouteParams {
    id: number;
    nombre: string;
    apellido: string;
}

export const Pantalla3Screen = ({ navigation }: Props) => {
    //hook useRoute permite acceder a los parámetros de navegación
    const route = useRoute();
    //console.log(route);
    const params = route.params as RouteParams;

    return (
        <View style={styles.container}>
            <Text style={styles.title}>Pantalla 3 Screen</Text>
            <Text>{params.id}, {params.nombre}, {params.apellido}</Text>
            <Button title='Regresar'
                onPress={() => navigation.goBack()} />
            <Button title='Ir home'
                onPress={() => navigation.popToTop()} />
        </View>
    )
}
