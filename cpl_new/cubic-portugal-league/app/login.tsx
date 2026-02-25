import { ScrollView, Text, View, Pressable, Platform, Image } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import * as Haptics from "expo-haptics";
import { useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const USERS = [
  "Espectador",
  "Afonso Carvalho",
  "Anton Duchesne",
  "Carolina Simão",
  "David Castro",
  "Fausto Fonte",
  "Francisco Fernandes",
  "Francisco Portela",
  "Gabriel Fernandes",
  "João Martins",
  "José Costa",
  "José Silva",
  "Kiary Russo",
  "Maria Costa",
  "Miguel Cabrita",
  "Miguel Pais",
  "Nuno Liu",
  "Pedro Simão",
  "Salvador Coelho",
  "Sara Martins",
  "Tomás Inácio",
];

export default function LoginScreen() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const handleSelectUser = async (userName: string) => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    
    setIsLoading(true);
    try {
      await AsyncStorage.setItem("currentUser", userName);
      router.replace("/(tabs)");
    } catch (error) {
      console.error("Erro ao guardar utilizador:", error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ScreenContainer className="p-0" containerClassName="bg-white">
      <ScrollView 
        contentContainerStyle={{ flexGrow: 1 }} 
        showsVerticalScrollIndicator={false}
        scrollEnabled={true}
      >
        <View className="flex-1 px-6 py-8 justify-start gap-6">
          {/* Header Section */}
          <View className="items-center gap-3 pt-4">
            <Image
              source={require("@/assets/images/icon.png")}
              style={{ width: 100, height: 100, resizeMode: "contain" }}
            />
            <Text className="text-3xl font-bold text-slate-900 text-center">
              Cubic Portugal
            </Text>
            <Text className="text-3xl font-bold text-slate-900 text-center">
              League
            </Text>
            <Text className="text-sm font-semibold text-emerald-600 text-center mt-1">
              2ª Edição - Clock
            </Text>
            <Text className="text-base text-slate-600 text-center mt-4 font-medium">
              Seleciona o teu perfil
            </Text>
          </View>

          {/* Users List */}
          <View className="gap-2.5 pb-4">
            {USERS.map((userName, index) => {
              const isSpectator = userName === "Espectador";
              
              return (
                <Pressable
                  key={index}
                  onPress={() => handleSelectUser(userName)}
                  disabled={isLoading}
                  style={({ pressed }) => [
                    {
                      backgroundColor: isSpectator 
                        ? pressed ? "#0369a1" : "#0ea5e9"
                        : pressed ? "#e2e8f0" : "#f1f5f9",
                      paddingVertical: 14,
                      paddingHorizontal: 16,
                      borderRadius: 12,
                      alignItems: "center",
                      justifyContent: "center",
                      borderWidth: 1,
                      borderColor: isSpectator ? "#0ea5e9" : "#cbd5e1",
                      opacity: isLoading ? 0.6 : 1,
                      transform: [{ scale: pressed && !isLoading ? 0.98 : 1 }],
                      shadowColor: isSpectator ? "#0ea5e9" : "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: isSpectator ? 0.2 : 0.05,
                      shadowRadius: 4,
                      elevation: isSpectator ? 3 : 1,
                    },
                  ]}
                >
                  <Text 
                    className={`text-base font-semibold text-center ${
                      isSpectator ? "text-white" : "text-slate-800"
                    }`}
                  >
                    {userName}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          {/* Footer */}
          <View className="items-center pt-4">
            <Text className="text-xs text-slate-400 text-center">
              Cubic Portugal League © 2026
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
