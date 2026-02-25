import { View, Text, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { WebView } from "react-native-webview";
import { ScreenContainer } from "@/components/screen-container";
import * as Haptics from "expo-haptics";
import { Platform } from "react-native";

export default function RegulamentoScreen() {
  const router = useRouter();

  const handleGoBack = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  };

  return (
    <ScreenContainer className="p-0">
      <View className="flex-1">
        {/* Header */}
        <View className="bg-red-600 px-4 py-4 flex-row items-center justify-between">
          <Pressable
            onPress={handleGoBack}
            style={({ pressed }) => [
              {
                opacity: pressed ? 0.7 : 1,
                paddingVertical: 8,
                paddingHorizontal: 12,
                borderRadius: 8,
              },
            ]}
          >
            <Text className="text-white text-lg font-bold">← Voltar</Text>
          </Pressable>
          <Text className="text-white text-lg font-bold">Regulamento</Text>
          <View style={{ width: 60 }} />
        </View>

        {/* WebView */}
        <WebView
          source={{
            uri: "https://drive.google.com/file/d/15WjGiCQWpAKYQKhm1bd_Ga8klW8FUPuC/view?usp=sharing",
          }}
          style={{ flex: 1 }}
          startInLoadingState={true}
        />
      </View>
    </ScreenContainer>
  );
}
