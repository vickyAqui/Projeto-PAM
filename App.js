import * as React from 'react';
import {
  Text,
  View,
  FlatList,
  TextInput,
  Alert,
  Image,
  StyleSheet,
} from 'react-native';
import { createStaticNavigation, useNavigation } from '@react-navigation/native';
import { Button } from '@react-navigation/elements';
import { createStackNavigator } from '@react-navigation/stack';

const staticTasks = [
  { id: '1', title: 'Criar layout da tela inicial', status: 'Concluida' },
  { id: '2', title: 'Integrar navegacao entre telas', status: 'Em andamento' },
  { id: '3', title: 'Testar login com credenciais', status: 'Pendente' },
  { id: '4', title: 'Revisar componentes visuais', status: 'Pendente' },
];

const developers = [
  {
    id: '1',
    name: 'Ana Souza',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&h=300&fit=crop',
  },
  {
    id: '2',
    name: 'Bruno Lima',
    image:
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=300&fit=crop',
  },
  {
    id: '3',
    name: 'Carla Mendes',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=300&h=300&fit=crop',
  },
];

function HomeScreen({ route }) {
  const navigation = useNavigation();
  const { username } = route.params || { username: 'admin' };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Home</Text>
      <Text style={styles.subtitle}>Bem-vindo, {username}!</Text>

      <View style={styles.buttonContainer}>
        <Button style={styles.button} onPress={() => navigation.navigate('Tasks')}>
          Ir para Tarefas
        </Button>
      </View>

      <View style={styles.buttonContainer}>
        <Button style={styles.button} onPress={() => navigation.navigate('Devs')}>
          Ir para Desenvolvedores
        </Button>
      </View>

      <View style={styles.buttonContainer}>
        <Button style={styles.button} onPress={() => navigation.replace('Login')}>
          Sair
        </Button>
      </View>
    </View>
  );
}

function LoginScreen() {
  const navigation = useNavigation();
  const [username, setUsername] = React.useState('');
  const [password, setPassword] = React.useState('');

  const handleLogin = () => {
    if (username === 'admin' && password === 'admin') {
      navigation.replace('Home', { username });
      return;
    }

    Alert.alert('Login invalido', 'Usuario ou senha incorretos. Use admin/admin.');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login</Text>

      <TextInput
        style={styles.input}
        placeholder="Usuario"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />

      <TextInput
        style={styles.input}
        placeholder="Senha"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <View style={styles.buttonContainer}>
        <Button style={styles.button} onPress={handleLogin}>
          Entrar
        </Button>
      </View>
    </View>
  );
}

function TasksScreen() {
  return (
    <View style={styles.screenContainer}>
      <Text style={styles.title}>Tarefas</Text>

      <FlatList
        data={staticTasks}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.cardTitle}>{item.title}</Text>
            <Text style={styles.cardText}>Status: {item.status}</Text>
          </View>
        )}
      />
    </View>
  );
}

function DevsScreen() {
  return (
    <View style={styles.screenContainer}>
      <Text style={styles.title}>Desenvolvedores</Text>

      <FlatList
        data={developers}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.devCard}>
            <Image source={{ uri: item.image }} style={styles.avatar} />
            <Text style={styles.cardTitle}>{item.name}</Text>
          </View>
        )}
      />
    </View>
  );
}

const MyStack = createStackNavigator({
  screens: {
    Home: HomeScreen,
    Login: LoginScreen,
    Tasks: TasksScreen,
    Devs: DevsScreen,
  },
});

const Navigation = createStaticNavigation(MyStack);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  screenContainer: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 16,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    marginBottom: 20,
  },
  input: {
    width: '100%',
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 12,
    backgroundColor: '#fff',
  },
  buttonContainer: {
    width: '100%',
    marginVertical: 6,
  },
  button: {
    width: '100%',
  },
  card: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 14,
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: '600',
  },
  cardText: {
    marginTop: 6,
    color: '#444',
  },
  devCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f7f7f7',
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
  },
  avatar: {
    width: 56,
    height: 56,
    borderRadius: 28,
    marginRight: 12,
  },
});

export default function App() {
  return <Navigation />;
}