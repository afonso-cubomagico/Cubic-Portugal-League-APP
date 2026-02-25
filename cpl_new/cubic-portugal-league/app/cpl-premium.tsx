import { View, Text, Pressable, Platform } from "react-native";
import { useRouter } from "expo-router";
import { WebView } from "react-native-webview";
import { ScreenContainer } from "@/components/screen-container";
import * as Haptics from "expo-haptics";

export default function CPLPremiumScreen() {
  const router = useRouter();

  const handleBack = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  };

  return (
    <ScreenContainer className="p-0">
      {/* Header with Back Button */}
      <View className="flex-row items-center justify-between bg-gradient-to-r from-purple-600 to-purple-700 px-6 py-4">
        <Pressable
          onPress={handleBack}
          style={({ pressed }) => [
            {
              opacity: pressed ? 0.6 : 1,
              paddingVertical: 8,
              paddingHorizontal: 12,
              borderRadius: 8,
            },
          ]}
        >
          <Text className="text-white text-lg font-bold">← Voltar</Text>
        </Pressable>
        <Text className="text-white text-lg font-bold">CPL Premium</Text>
        <View className="w-12" />
      </View>

      {/* WebView */}
      <WebView
        source={{
          uri: "https://drive.google.com/file/d/1vzwtiC8xZRyxZ_h4Gu6ELLBlwZ9TkOQc/preview",
        }}
        style={{ flex: 1 }}
        startInLoadingState={true}
      />
    </ScreenContainer>
  );
}
