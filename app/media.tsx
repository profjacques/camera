// Importa do expo-router:
// - Link: cria links de navegação
// - Stack: manipula opções da tela (não está sendo usado aqui diretamente)
// - useLocalSearchParams: pega parâmetros passados pela rota (ex: ?media=...&type=...)
// - useRouter: permite navegação programática (ex: voltar, avançar)
import { Link, Stack, useLocalSearchParams, useRouter } from "expo-router";

// Importa componentes do React Native
// - Alert: exibe caixas de diálogo
// - Image: renderiza imagens
// - StyleSheet: cria estilos
import { Alert, Image, StyleSheet } from "react-native";

// Importa componentes customizados com suporte a tema
import { ThemedText } from "@/components/ThemedText";
import { ThemedView } from "@/components/ThemedView";

// Botão customizado (provavelmente estilizado pelo projeto)
import ObscuraButton from "@/components/ObscuraButton";

// Função da Expo Media Library para salvar arquivos (fotos/vídeos) na galeria do dispositivo
import { saveToLibraryAsync } from "expo-media-library";

// Tela principal da rota "media"
export default function MediaScreen() {
  // Pega os parâmetros da URL/rota (ex: media e type)
  // - media: caminho do arquivo
  // - type: tipo de mídia (photo ou video)
  const { media, type } = useLocalSearchParams();

  // Hook de navegação programática
  const router = useRouter();

  // Loga os parâmetros no console (bom para debug)
  console.log(media, type);

  return (
    <ThemedView style={styles.container}>
      {
        // Se o tipo for "photo", renderiza a imagem
        type === "photo" ? (
          <Image
            source={{ uri: `file://${media}` }} // Caminho da imagem
            style={{ width: "100%", height: "80%", resizeMode: "contain" }}
          />
        ) : null
        // Aqui poderia entrar um <Video> para exibir vídeos no futuro
        // <Video source={{ uri: media }} style={{ width: "100%", height: "100%" }} />
      }

      {/* Botão customizado para salvar a mídia na galeria */}
      <ObscuraButton
        title="Save to gallery"
        containerStyle={{ alignSelf: "center" }}
        onPress={async () => {
          // Salva a mídia no dispositivo
          saveToLibraryAsync(media as string);

          // Alerta para o usuário
          Alert.alert("Saved to gallery!");

          // Volta para a tela anterior
          router.back();
        }}
      />

      {/* Link que apaga a mídia (lógica de exclusão ainda não implementada)
          e volta para a Home */}
      <Link href="/" style={styles.link}>
        <ThemedText type="link">Delete and go back</ThemedText>
      </Link>
    </ThemedView>
  );
}

// Estilos da tela
const styles = StyleSheet.create({
  container: {
    flex: 1,        // Ocupa a tela inteira
    padding: 20,    // Espaçamento interno
  },
  link: {
    marginTop: 15,      // Espaço acima do link
    paddingVertical: 15,// Espaço interno em cima e embaixo
    alignSelf: "center" // Centraliza o link horizontalmente
  },
});