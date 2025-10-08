// Importa temas e o ThemeProvider do React Navigation
// - DarkTheme e DefaultTheme são temas prontos (claro/escuro)
// - ThemeProvider aplica o tema para os componentes do app
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";

// Hook do Expo para carregar fontes personalizadas
import { useFonts } from "expo-font";

// Stack do Expo Router, usado para navegação em pilha (stack navigation)
import { Stack } from "expo-router";

// Biblioteca do Expo para controlar a SplashScreen (tela de abertura)
import * as SplashScreen from "expo-splash-screen";

// Hook nativo do React para efeitos colaterais
import { useEffect } from "react";

// Importa a biblioteca react-native-reanimated (necessária para animações)
import "react-native-reanimated";

// Hook customizado para detectar se o dispositivo está em modo claro ou escuro
import { useColorScheme } from "@/hooks/useColorScheme";

// Componente que habilita o uso de gestos (arrastar, deslizar, etc)
import { GestureHandlerRootView } from "react-native-gesture-handler";

// Impede que a splash screen desapareça automaticamente
// (só será escondida manualmente quando os recursos terminarem de carregar)
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  // Detecta se o usuário está no tema claro ou escuro
  const colorScheme = useColorScheme();

  // Carrega a fonte personalizada "SpaceMono" que está dentro de assets/fonts
  const [loaded] = useFonts({
    SpaceMono: require("../assets/fonts/SpaceMono-Regular.ttf"),
  });

  // Assim que as fontes forem carregadas, esconde a splash screen
  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  // Enquanto as fontes não carregarem, não renderiza nada (retorna null)
  if (!loaded) {
    return null;
  }

  return (
    // Componente raiz que garante suporte a gestos
    <GestureHandlerRootView>
      {/* Aplica o tema ao app - aqui está fixo no DarkTheme */}
      {/* Poderia ser condicional: value={colorScheme === "dark" ? DarkTheme : DefaultTheme} */}
      <ThemeProvider value={DarkTheme}>
        
        {/* Define as telas do app usando navegação em pilha */}
        <Stack>
          {/* Tela inicial, sem cabeçalho */}
          <Stack.Screen name="index" options={{ headerShown: false }} />

          {/* Tela de permissões exibida como modal, com cabeçalho visível */}
          <Stack.Screen
            name="permissions"
            options={{ presentation: "modal", headerShown: true }}
          />

          {/* Tela de mídia exibida como modal, mas sem cabeçalho */}
          <Stack.Screen
            name="media"
            options={{ presentation: "modal", headerShown: false }}
          />

          {/* Tela de erro (not-found), aparece como modal */}
          <Stack.Screen name="+not-found" options={{ presentation: "modal" }} />
        </Stack>
      </ThemeProvider>
    </GestureHandlerRootView>
  );
}
