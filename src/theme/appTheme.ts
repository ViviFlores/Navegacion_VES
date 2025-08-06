import { StyleSheet } from "react-native";

//Definir estilos globales
export const styles = StyleSheet.create({
    container: {
        margin: 20
    },
    title: {
        fontSize: 20,
        fontWeight: 'bold',
        marginBottom: 10
    },
    button: {
        backgroundColor: '#A5DCE6',
        width: 65,
        height: 45,
        borderRadius: 10,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 10,
        marginTop: 10
    },
    buttonText: {
        fontSize: 15,
        fontWeight: 'bold'
    },
    image: {
        width: 160,
        height: 160,
        borderRadius: 50
    },
    containerImage: {
        //backgroundColor: 'blue',
        alignItems: 'center'
    },
    containerMenu: {
        //backgroundColor:'red'
        marginVertical: 35,
        marginHorizontal: 30
    },
    buttonMenu: {
        marginVertical: 10
    },
    buttonMenuText: {
        fontSize: 18
    }
})