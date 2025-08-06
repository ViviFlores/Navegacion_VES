import React from 'react';
import { Text, View } from 'react-native';
import { styles } from '../theme/appTheme';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParams } from '../navigator/StackNavigator';

type Props = StackScreenProps<RootStackParams, 'Persona'>;
//Interface para los parámetros de navegación
// interface RouteParams {
//     id: number;
//     nombre: string;
//     apellido: string;
// }

export const PersonaScreen = ({ route }: Props) => {
    //console.log(props.route);
    //const params = route.params as RouteParams;
    const params = route.params;
    //console.log(params);


    return (
        <View style={styles.container}>
            <Text style={styles.title}>Persona Screen</Text>
            <Text>{params.id}, {params.nombre}, {params.apellido}</Text>
        </View>
    )
}
