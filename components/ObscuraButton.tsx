// Importa tipos para definir propriedades de componentes em React
import { ComponentProps } from "react";
// Importa a biblioteca de ícones Ionicons (pacote do Expo)
import { Ionicons } from "@expo/vector-icons";
// Importa elementos e tipos do React Native
import {
  StyleProp,
  StyleSheet,
  Text,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
// Importa um objeto de cores customizado do projeto
import { Colors } from "@/constants/Colors";

// Interface para tipar as props do botão
interface ObscuraButtonProps {
  onPress: () => void; // Função chamada quando o botão é pressionado
  title?: string; // Texto opcional que pode aparecer no botão
  iconName?: ComponentProps<typeof Ionicons>["name"]; 
  // Nome do ícone da biblioteca Ionicons (ex: "home", "camera")
  containerStyle?: StyleProp<ViewStyle>; 
  // Estilo adicional que pode ser passado para customizar o container
  iconSize?: number; // Tamanho do ícone (opcional)
}

// Componente funcional que representa o botão
export default function ObscuraButton({
  onPress,
  iconName,
  title,
  containerStyle,
  iconSize,
}: ObscuraButtonProps) {
  return (
    <TouchableOpacity
      onPress={onPress} // Chama a função passada ao clicar
      style={[
        styles.container, // Estilo base
        {
          backgroundColor: Colors.dark.background, // Cor de fundo vinda do tema
          borderRadius: title ? 6 : 40, // Bordas arredondadas (se tiver texto, menor radius; se for só ícone, círculo)
          alignSelf: "flex-start", // Faz o botão se ajustar ao conteúdo
        },
        containerStyle, // Permite sobrescrever estilos ao usar o componente
      ]}
    >
      {/* Renderiza o ícone apenas se a prop iconName for passada */}
      {iconName && (
        <Ionicons name={iconName} size={iconSize ?? 28} color={"white"} />
      )}

      {/* Renderiza o título apenas se existir */}
      {title ? (
        <Text
          style={{
            fontSize: 14,
            fontWeight: "600",
            color: "white",
          }}
        >
          {title}
        </Text>
      ) : null}
    </TouchableOpacity>
  );
}

// Estilos do container do botão
const styles = StyleSheet.create({
  container: {
    padding: 7, // Espaçamento interno
    borderRadius: 40, // Borda arredondada (default, mas pode ser alterada dinamicamente)
    flexDirection: "row", // Alinha ícone e texto lado a lado
    alignItems: "center", // Centraliza verticalmente ícone e texto
    gap: 7, // Espaçamento entre ícone e texto
  },
});
