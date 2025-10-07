import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ListaContatos from './src/screens/ListaContatos';
import DetalheContato from './src/screens/DetalheContato';

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Lista">
        <Stack.Screen name="Lista" component={ListaContatos} />
        <Stack.Screen name="Detalhe" component={DetalheContato} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}