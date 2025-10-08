// Importa Link e Stack do expo-router
// - Link: usado para navegar entre rotas
// - Stack: permite definir configurações da tela atual na navegação em pilha
import { Link, Stack } from 'expo-router';

// Importa o StyleSheet para criar estilos nativos
import { StyleSheet } from 'react-native';

// Importa componentes customizados que aplicam tema (cores claras/escura)
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

// Componente principal da tela "Not Found"
export default function NotFoundScreen() {
  return (
    <>
      {/* Configura o título da tela dentro da Stack */}
      <Stack.Screen options={{ title: 'Oops!' }} />

      {/* Usa ThemedView como container da tela */}
      <ThemedView style={styles.container}>
        
        {/* Mensagem de erro */}
        <ThemedText type="title">This screen doesn't exist.</ThemedText>

        {/* Link que leva o usuário de volta para a Home (rota "/") */}
        <Link href="/" style={styles.link}>
          <ThemedText type="link">Go to home screen!</ThemedText>
        </Link>
      </ThemedView>
    </>
  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1, // Ocupa a tela inteira
    alignItems: 'center', // Centraliza elementos no eixo horizontal
    justifyContent: 'center', // Centraliza elementos no eixo vertical
    padding: 20, // Espaçamento interno
  },
  link: {
    marginTop: 15, // Espaço acima do link
    paddingVertical: 15, // Espaçamento interno vertical (topo e base)
  },
});
