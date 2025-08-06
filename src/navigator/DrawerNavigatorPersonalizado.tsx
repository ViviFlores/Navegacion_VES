import { createDrawerNavigator, DrawerContentComponentProps, DrawerContentScrollView } from '@react-navigation/drawer';
import { AjustesScreem } from '../screens/AjustesScreem';
import { StackNavigator } from './StackNavigator';
import { Image, Text, TouchableOpacity, View } from 'react-native';
import { styles } from '../theme/appTheme';

const Drawer = createDrawerNavigator();

export const DrawerNavigatorPersonalizado = () => {
  return (
    <Drawer.Navigator
      drawerContent={(props) => <DrawerContent {...props} />}>
      <Drawer.Screen name="StackNavigator" options={{ title: 'Home' }} component={StackNavigator} />
      <Drawer.Screen name="Ajustes" component={AjustesScreem} />
    </Drawer.Navigator>
  );
}

//Crear componente para el contenido del drawer
const DrawerContent = ({ navigation }: DrawerContentComponentProps) => {
  return (
    <DrawerContentScrollView>
      <View style={styles.containerImage}>
        <Image
          source={{
            uri: 'https://cdn-icons-png.flaticon.com/512/219/219969.png'
          }}
          style={styles.image}
        />
      </View>
      <View style={styles.containerMenu}>
        <TouchableOpacity style={styles.buttonMenu}
          onPress={() => navigation.navigate('StackNavigator')}>
          <Text style={styles.buttonMenuText}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.buttonMenu}
          onPress={() => navigation.navigate('Ajustes')}>
          <Text style={styles.buttonMenuText}>Ajustes</Text>
        </TouchableOpacity>
      </View>
    </DrawerContentScrollView>
  )
}