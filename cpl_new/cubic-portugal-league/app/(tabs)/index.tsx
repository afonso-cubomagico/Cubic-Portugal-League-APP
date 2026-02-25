import { ScrollView, Text, View, Pressable, Image, Platform } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import * as Haptics from "expo-haptics";
import { useState, useEffect } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";

const THEME_COLORS = {
  branco: { bg: "bg-white", text: "text-slate-900", accent: "bg-slate-100" },
  preto: { bg: "bg-slate-900", text: "text-white", accent: "bg-slate-800" },
  cinzento: { bg: "bg-gray-200", text: "text-gray-900", accent: "bg-gray-300" },
  azul: { bg: "bg-blue-100", text: "text-blue-900", accent: "bg-blue-200" },
  verde: { bg: "bg-green-100", text: "text-green-900", accent: "bg-green-200" },
  roxo: { bg: "bg-purple-100", text: "text-purple-900", accent: "bg-purple-200" },
  vermelho: { bg: "bg-red-100", text: "text-red-900", accent: "bg-red-200" },
  rosa: { bg: "bg-pink-100", text: "text-pink-900", accent: "bg-pink-200" },
  laranja: { bg: "bg-orange-100", text: "text-orange-900", accent: "bg-orange-200" },
  amarelo: { bg: "bg-yellow-100", text: "text-yellow-900", accent: "bg-yellow-200" },
};

// Fases da competição com datas de fim
const PHASES = [
  { name: "Fase de Grupos", end: new Date(2026, 2, 12, 20, 0, 0) },
  { name: "Semi-Final", end: new Date(2026, 2, 18, 20, 0, 0) },
  { name: "Confronto do 3º Lugar", end: new Date(2026, 2, 22, 20, 0, 0) },
  { name: "Final", end: new Date(2026, 2, 27, 20, 0, 0) },
  { name: "Divulgação de Resultados", end: new Date(2026, 3, 10, 20, 0, 0) },
];

const getCurrentPhase = () => {
  const now = new Date();
  for (const phase of PHASES) {
    if (now < phase.end) return phase;
  }
  return null;
};

const getTimeRemaining = (end: Date) => {
  const now = new Date();
  const diff = end.getTime() - now.getTime();
  if (diff <= 0) return null;
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days, hours, minutes, seconds };
};

const getCompetitionPhase = () => {
  const now = new Date();
  const month = now.getMonth() + 1;
  const day = now.getDate();
  if (month === 3) {
    if (day < 13) return "📅 Fase de Grupos, de 1 a 12 de Março (até às 20h00)";
    else if (day < 19) return "📅 Semi-Final, de 13 a 18 de Março (até às 20h00)";
    else if (day < 23) return "📅 Confronto do 3º Lugar, de 19 a 22 de Março (até às 20h00)";
    else if (day < 28) return "📅 Final, de 23 a 27 de Março (até às 20h00)";
    else return "📅 Divulgação de Resultados Finais da 2ª Edição";
  } else if (month === 4 && day >= 10) {
    return "📅 Fica atento à próxima Edição!";
  } else if (month === 4 && day < 10) {
    return "📅 Divulgação de Resultados Finais da 2ª Edição";
  }
  return "📅 Fase de Grupos, de 1 a 12 de Março (até às 20h00)";
};

export default function HomeScreen() {
  const router = useRouter();
  const [currentTheme, setCurrentTheme] = useState("branco");
  const [showThemeSelector, setShowThemeSelector] = useState(false);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [showCompetitionInfo, setShowCompetitionInfo] = useState(false);
  const [countdown, setCountdown] = useState<{ days: number; hours: number; minutes: number; seconds: number } | null>(null);
  const [currentPhase, setCurrentPhase] = useState<{ name: string; end: Date } | null>(null);
  const theme = THEME_COLORS[currentTheme as keyof typeof THEME_COLORS];

  useEffect(() => {
    const loadUser = async () => {
      try {
        const user = await AsyncStorage.getItem("currentUser");
        if (!user) {
          router.replace("/login");
          return;
        }
        setCurrentUser(user);
        const photo = await AsyncStorage.getItem(`profilePhoto_${user}`);
        setProfilePhoto(photo);
      } catch (error) {
        router.replace("/login");
      }
    };
    loadUser();
  }, []);

  useEffect(() => {
    const refreshPhoto = async () => {
      if (currentUser) {
        const photo = await AsyncStorage.getItem(`profilePhoto_${currentUser}`);
        setProfilePhoto(photo);
      }
    };
    refreshPhoto();
  }, [currentUser]);

  // Contagem regressiva
  useEffect(() => {
    const phase = getCurrentPhase();
    setCurrentPhase(phase);
    const interval = setInterval(() => {
      const p = getCurrentPhase();
      setCurrentPhase(p);
      if (p) {
        setCountdown(getTimeRemaining(p.end));
      } else {
        setCountdown(null);
      }
    }, 1000);
    if (phase) setCountdown(getTimeRemaining(phase.end));
    return () => clearInterval(interval);
  }, []);

  const handleNavigate = (route: string) => {
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    router.push(route as any);
  };

  const handleThemeChange = (themeName: string) => {
    setCurrentTheme(themeName);
    setShowThemeSelector(false);
    if (Platform.OS !== "web") Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  };

  return (
    <ScreenContainer className="p-0" containerClassName={`${theme.bg} ${theme.text}`}>
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        <View className="flex-1 px-6 py-8 justify-center gap-6">

          {/* Header */}
          <View className="flex-row items-center justify-between mb-4">
            <Pressable
              onPress={() => handleNavigate("/profile")}
              style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 }]}
            >
              {profilePhoto ? (
                <Image source={{ uri: profilePhoto }} style={{ width: 36, height: 36, borderRadius: 18, borderWidth: 2, borderColor: "#0a7ea4" }} />
              ) : (
                <Text className="text-2xl">👤</Text>
              )}
            </Pressable>
            <View className="flex-row gap-2">
              <Pressable
                onPress={() => setShowThemeSelector(!showThemeSelector)}
                style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 }]}
              >
                <Text className="text-2xl">🎨</Text>
              </Pressable>
              <Pressable
                onPress={async () => {
                  await AsyncStorage.removeItem("currentUser");
                  router.replace("/login");
                }}
                style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8 }]}
              >
                <Text className="text-2xl">🚪</Text>
              </Pressable>
            </View>
          </View>

          {/* Theme Selector */}
          {showThemeSelector && (
            <View className={`${theme.accent} rounded-lg p-4 mb-4`}>
              <Text className={`${theme.text} font-bold mb-3`}>Escolha o Tema:</Text>
              <View className="flex-row flex-wrap gap-2">
                {Object.keys(THEME_COLORS).map((themeName) => (
                  <Pressable
                    key={themeName}
                    onPress={() => handleThemeChange(themeName)}
                    style={({ pressed }) => [{
                      paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8,
                      opacity: pressed ? 0.7 : 1,
                      backgroundColor: currentTheme === themeName ? "#0a7ea4" : "rgba(0,0,0,0.1)",
                    }]}
                  >
                    <Text className={currentTheme === themeName ? "text-white font-bold text-xs" : `${theme.text} text-xs`}>
                      {themeName.charAt(0).toUpperCase() + themeName.slice(1)}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {/* Welcome */}
          {currentUser && (
            <View className="items-center mb-2">
              <Text className={`text-lg font-semibold ${theme.text}`}>
                {currentUser === "Carolina Simão" || currentUser === "Sara Martins" || currentUser === "Maria Costa"
                  ? `Bem-vinda ${currentUser}`
                  : `Bem-vindo ${currentUser}`}
              </Text>
            </View>
          )}

          {/* Logo */}
          <View className="items-center mb-4">
            <Image source={require("@/assets/images/icon.png")} style={{ width: 140, height: 140, resizeMode: "contain" }} />
          </View>

          {/* Title */}
          <View className="items-center mb-4">
            <Text className={`text-4xl font-bold ${theme.text} text-center`}>Cubic Portugal</Text>
            <Text className={`text-4xl font-bold ${theme.text} text-center`}>League</Text>
            <Text className="text-lg font-semibold text-green-600 mt-2">2ª Edição - Clock</Text>
          </View>

          {/* Contagem Regressiva */}
          {countdown && currentPhase && (
            <View className={`${theme.accent} rounded-2xl p-4 items-center mb-2`}>
              <Text className={`text-xs font-semibold ${theme.text} opacity-70 mb-2`}>
                ⏱ Tempo restante — {currentPhase.name}
              </Text>
              <View className="flex-row gap-3 justify-center">
                {[
                  { value: countdown.days, label: "Dias" },
                  { value: countdown.hours, label: "Horas" },
                  { value: countdown.minutes, label: "Min" },
                  { value: countdown.seconds, label: "Seg" },
                ].map((item) => (
                  <View key={item.label} className="items-center">
                    <View style={{ backgroundColor: "#0a7ea4", borderRadius: 8, paddingHorizontal: 12, paddingVertical: 6, minWidth: 48, alignItems: "center" }}>
                      <Text style={{ color: "white", fontSize: 22, fontWeight: "bold" }}>
                        {String(item.value).padStart(2, "0")}
                      </Text>
                    </View>
                    <Text className={`text-xs ${theme.text} opacity-60 mt-1`}>{item.label}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* Buttons */}
          <View className="gap-4">
            <Pressable
              onPress={() => handleNavigate("/regulamento")}
              style={({ pressed }) => [{ backgroundColor: pressed ? "rgba(220, 38, 38, 0.85)" : "rgb(220, 38, 38)", paddingVertical: 20, paddingHorizontal: 24, borderRadius: 20, alignItems: "center", justifyContent: "center", transform: [{ scale: pressed ? 0.94 : 1 }], shadowColor: "#DC2626", shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.25, shadowRadius: 12, elevation: 8 }]}
            >
              <Image source={{ uri: "https://i.postimg.cc/hvB3VMWQ/Chat-GPT-Image-11-01-2026-13-23-35.png" }} style={{ width: 220, height: 90, resizeMode: "contain", marginBottom: 12 }} />
              <Text className="text-sm text-red-50 text-center font-semibold leading-relaxed">Revê o Regulamento Oficial da CPL a cumprir nesta Edição</Text>
            </Pressable>

            <Pressable
              onPress={() => handleNavigate("/classificacoes")}
              style={({ pressed }) => [{ backgroundColor: pressed ? "rgba(6, 182, 212, 0.85)" : "rgb(6, 182, 212)", paddingVertical: 20, paddingHorizontal: 24, borderRadius: 20, alignItems: "center", justifyContent: "center", transform: [{ scale: pressed ? 0.94 : 1 }], shadowColor: "#06B6D4", shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.25, shadowRadius: 12, elevation: 8 }]}
            >
              <Image source={{ uri: "https://files.manuscdn.com/user_upload_by_module/session_file/310519663370297035/dlDgGJsXLXTqIsKE.png" }} style={{ width: 220, height: 90, resizeMode: "contain", marginBottom: 12 }} />
              <Text className="text-sm text-cyan-50 text-center font-semibold leading-relaxed">Ver tabela e resultados</Text>
            </Pressable>

            <Pressable
              onPress={() => handleNavigate("/submeter-resultados")}
              style={({ pressed }) => [{ backgroundColor: pressed ? "rgba(147, 51, 234, 0.85)" : "rgb(147, 51, 234)", paddingVertical: 20, paddingHorizontal: 24, borderRadius: 20, alignItems: "center", justifyContent: "center", transform: [{ scale: pressed ? 0.94 : 1 }], shadowColor: "#9333EA", shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.25, shadowRadius: 12, elevation: 8 }]}
            >
              <Text className="text-2xl font-bold text-white mb-2">🏆</Text>
              <Text className="text-lg font-bold text-white">Submeter Resultados</Text>
              <Text className="text-sm text-purple-50 mt-2 text-center font-semibold leading-relaxed">Submete os resultados do teu confronto</Text>
            </Pressable>

            <Pressable
              onPress={() => handleNavigate("/cpl-premium")}
              style={({ pressed }) => [{ backgroundColor: pressed ? "rgba(168, 85, 247, 0.85)" : "rgb(168, 85, 247)", paddingVertical: 20, paddingHorizontal: 24, borderRadius: 20, alignItems: "center", justifyContent: "center", transform: [{ scale: pressed ? 0.94 : 1 }], shadowColor: "#A855F7", shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.25, shadowRadius: 12, elevation: 8 }]}
            >
              <Text className="text-2xl font-bold text-white mb-2">👑</Text>
              <Text className="text-lg font-bold text-white">CPL Premium</Text>
              <Text className="text-sm text-purple-50 mt-2 text-center font-semibold leading-relaxed">Fica a conhecer todos os beneficios de ser Premium</Text>
            </Pressable>
          </View>

          {/* Histórico de Notificações */}
          <View className="flex-row gap-2 justify-center mb-2">
            <Pressable
              onPress={() => handleNavigate("/notifications-history")}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, backgroundColor: theme.accent === "bg-slate-100" ? "#E2E8F0" : theme.accent }]}
            >
              <Text className={`text-xs font-semibold ${theme.text}`}>📄 Histórico de Notificações</Text>
            </Pressable>
          </View>

          {/* Data de Competição */}
          <View className="items-center mb-4">
            <Pressable
              onPress={() => setShowCompetitionInfo(!showCompetitionInfo)}
              style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1, paddingVertical: 8, paddingHorizontal: 12, borderRadius: 8, backgroundColor: theme.accent === "bg-slate-100" ? "#E2E8F0" : theme.accent }]}
            >
              <Text className={`text-xs font-semibold ${theme.text}`}>Data de Competição atual</Text>
            </Pressable>
            {showCompetitionInfo && (
              <View className={`${theme.accent} rounded-lg p-3 mt-2 w-full`}>
                <Text className={`text-sm ${theme.text} text-center font-semibold`}>{getCompetitionPhase()}</Text>
              </View>
            )}
          </View>

          {/* Footer */}
          <View className="items-center mt-6 gap-3">
            <Text className={`text-xs ${theme.text} opacity-60 text-center`}>
              Fica atento ao grupo de Comunicados no Grupo de Whatsapp para possíveis atualizações desta aplicação!
            </Text>
            <Text className={`text-xs ${theme.text} opacity-60 text-center`}>Organizador e Desenvolvedor: Afonso Carvalho</Text>
            <Text className={`text-xs ${theme.text} opacity-50 text-center`}>Cubic Portugal League © 2025</Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
