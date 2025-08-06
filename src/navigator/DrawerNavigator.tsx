import { createDrawerNavigator } from '@react-navigation/drawer';
import { AjustesScreem } from '../screens/AjustesScreem';
import { StackNavigator } from './StackNavigator';

const Drawer = createDrawerNavigator();

export const DrawerNavigator = () => {
  return (
    <Drawer.Navigator>
      <Drawer.Screen name="StackNavigator" options={{title:'Home'}} component={StackNavigator} />
      <Drawer.Screen name="Ajustes" component={AjustesScreem} />
    </Drawer.Navigator>
  );
}