import { View, Text, Pressable, Platform, Image, ScrollView, ActivityIndicator } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import * as Haptics from "expo-haptics";
import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system/legacy";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect } from "react";

export default function ProfileScreen() {
  const router = useRouter();
  const [profilePhoto, setProfilePhoto] = useState<string | null>(null);
  const [currentUser, setCurrentUser] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadProfile = async () => {
      try {
        const user = await AsyncStorage.getItem("currentUser");
        const photo = await AsyncStorage.getItem(`profilePhoto_${user}`);
        setCurrentUser(user);
        setProfilePhoto(photo);
      } catch (error) {
        console.error("Erro ao carregar perfil:", error);
      }
    };
    loadProfile();
  }, []);

  const handleBack = () => {
    if (Platform.OS !== "web") {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    router.back();
  };

  const pickImage = async () => {
    try {
      setLoading(true);
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const uri = result.assets[0].uri;
        await saveProfilePhoto(uri);
      }
    } catch (error) {
      console.error("Erro ao selecionar imagem:", error);
    } finally {
      setLoading(false);
    }
  };

  const takePhoto = async () => {
    try {
      setLoading(true);
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

      if (!result.canceled && result.assets[0]) {
        const uri = result.assets[0].uri;
        await saveProfilePhoto(uri);
      }
    } catch (error) {
      console.error("Erro ao tirar foto:", error);
    } finally {
      setLoading(false);
    }
  };

  const saveProfilePhoto = async (uri: string) => {
    try {
      const fileName = `profile_${currentUser}_${Date.now()}.jpg`;
      const newPath = `${FileSystem.documentDirectory}${fileName}`;
      
      await FileSystem.copyAsync({
        from: uri,
        to: newPath,
      });

      await AsyncStorage.setItem(`profilePhoto_${currentUser}`, newPath);
      setProfilePhoto(newPath);

      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.error("Erro ao guardar foto:", error);
    }
  };

  const removePhoto = async () => {
    try {
      if (profilePhoto) {
        await FileSystem.deleteAsync(profilePhoto, { idempotent: true });
      }
      await AsyncStorage.removeItem(`profilePhoto_${currentUser}`);
      setProfilePhoto(null);

      if (Platform.OS !== "web") {
        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      }
    } catch (error) {
      console.error("Erro ao remover foto:", error);
    }
  };

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
        {/* Header with Back Button */}
        <View className="flex-row items-center justify-between bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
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
          <Text className="text-white text-lg font-bold">Meu Perfil</Text>
          <View className="w-12" />
        </View>

        {/* Profile Content */}
        <View className="flex-1 px-6 py-8 gap-6">
          {/* Profile Photo Section */}
          <View className="items-center gap-4">
            <View className="w-32 h-32 rounded-full bg-gray-200 items-center justify-center overflow-hidden border-4 border-blue-500">
              {profilePhoto ? (
                <Image
                  source={{ uri: profilePhoto }}
                  style={{ width: 128, height: 128 }}
                />
              ) : (
                <Text className="text-5xl">📷</Text>
              )}
            </View>

            {currentUser && (
              <Text className="text-2xl font-bold text-gray-900">{currentUser}</Text>
            )}
          </View>

          {/* Action Buttons */}
          <View className="gap-3">
            <Pressable
              onPress={takePhoto}
              disabled={loading}
              style={({ pressed }) => [
                {
                  backgroundColor: pressed ? "rgba(59, 130, 246, 0.85)" : "rgb(59, 130, 246)",
                  paddingVertical: 16,
                  paddingHorizontal: 24,
                  borderRadius: 12,
                  alignItems: "center",
                  opacity: loading ? 0.6 : 1,
                },
              ]}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <>
                  <Text className="text-lg font-bold text-white mb-1">📸</Text>
                  <Text className="text-white font-semibold">Tirar Foto</Text>
                </>
              )}
            </Pressable>

            <Pressable
              onPress={pickImage}
              disabled={loading}
              style={({ pressed }) => [
                {
                  backgroundColor: pressed ? "rgba(34, 197, 94, 0.85)" : "rgb(34, 197, 94)",
                  paddingVertical: 16,
                  paddingHorizontal: 24,
                  borderRadius: 12,
                  alignItems: "center",
                  opacity: loading ? 0.6 : 1,
                },
              ]}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <>
                  <Text className="text-lg font-bold text-white mb-1">🖼️</Text>
                  <Text className="text-white font-semibold">Escolher da Galeria</Text>
                </>
              )}
            </Pressable>

            {profilePhoto && (
              <Pressable
                onPress={removePhoto}
                disabled={loading}
                style={({ pressed }) => [
                  {
                    backgroundColor: pressed ? "rgba(239, 68, 68, 0.85)" : "rgb(239, 68, 68)",
                    paddingVertical: 16,
                    paddingHorizontal: 24,
                    borderRadius: 12,
                    alignItems: "center",
                    opacity: loading ? 0.6 : 1,
                  },
                ]}
              >
                <Text className="text-lg font-bold text-white mb-1">🗑️</Text>
                <Text className="text-white font-semibold">Remover Foto</Text>
              </Pressable>
            )}
          </View>

          {/* Info Text */}
          <View className="bg-blue-50 rounded-lg p-4 gap-2">
            <Text className="text-sm text-blue-900 font-semibold">ℹ️ Informações</Text>
            <Text className="text-xs text-blue-800">
              A sua foto de perfil é guardada de forma segura no seu dispositivo e será exibida sempre que voltar à aplicação.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
