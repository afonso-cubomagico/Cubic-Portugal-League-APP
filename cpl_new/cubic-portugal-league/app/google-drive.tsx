import { View, Text, Pressable, Platform } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { WebView } from "react-native-webview";
import { useState } from "react";
import * as Haptics from "expo-haptics";

export default function GoogleDriveScreen() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(true);

  const handleBack = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  };

  return (
    <ScreenContainer className="p-0" edges={["top", "left", "right", "bottom"]}>
      {/* Header */}
      <View className="bg-blue-500 px-4 py-3 flex-row items-center gap-3">
        <Pressable
          onPress={handleBack}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.6 : 1,
              paddingVertical: 8,
              paddingHorizontal: 8,
            },
          ]}
        >
          <Text className="text-xl text-white">← Voltar</Text>
        </Pressable>
        <Text className="text-xl font-bold text-white flex-1">Documentos e Recursos</Text>
      </View>

      {/* WebView */}
      <View className="flex-1">
        {isLoading && (
          <View className="absolute inset-0 bg-background justify-center items-center z-10">
            <Text className="text-muted">Carregando...</Text>
          </View>
        )}
        <WebView
          source={{ uri: "https://drive.google.com/file/d/15WjGiCQWpAKYQKhm1bd_Ga8klW8FUPuC/view?usp=sharing" }}
          onLoadEnd={() => setIsLoading(false)}
          startInLoadingState={true}
          scalesPageToFit={true}
          javaScriptEnabled={true}
          domStorageEnabled={true}
        />
      </View>
    </ScreenContainer>
  );
}
