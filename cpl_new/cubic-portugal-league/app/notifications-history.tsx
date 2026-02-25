import { ScrollView, Text, View, Pressable } from "react-native";
import { useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { useColors } from "@/hooks/use-colors";

const notificationsHistory = [
  {
    id: "1",
    title: "Cubic Portugal League",
    body: "Faltam 4 dias para o início da 2ª Edição da CPL! Revê o Regulamento!",
    date: "25 de Fevereiro",
    time: "10:00",
  },
  {
    id: "2",
    title: "Cubic Portugal League",
    body: "Já reviste o Regulamento da CPL? Faltam 4 dias, é melhor não arriscar...",
    date: "25 de Fevereiro",
    time: "15:00",
  },
  {
    id: "3",
    title: "Cubic Portugal League",
    body: "Revê o Regulamento para não teres possíveis problemas no início do Campeonato.",
    date: "25 de Fevereiro",
    time: "20:00",
  },
  {
    id: "4",
    title: "Data de Competição Atual",
    body: "📅 Fase de Grupos, de 1 a 12 de Março (até às 20h00)",
    date: "1 de Março",
    time: "15:00",
  },
  {
    id: "5",
    title: "Data de Competição Atual",
    body: "📅 Fase de Grupos, de 1 a 12 de Março (até às 20h00)",
    date: "5 de Março",
    time: "15:00",
  },
  {
    id: "6",
    title: "Data de Competição Atual",
    body: "📅 Fase de Grupos, de 1 a 12 de Março (até às 20h00)",
    date: "10 de Março",
    time: "15:00",
  },
  {
    id: "7",
    title: "Cubic Portugal League",
    body: "Último dia para submeter Resultados dos Confrontos da Fase de Grupos! Despacha-te!",
    date: "12 de Março",
    time: "10:00",
  },
  {
    id: "8",
    title: "Cubic Portugal League",
    body: "Só tens mais 5 horas para submeter os Resultados...",
    date: "12 de Março",
    time: "15:00",
  },
  {
    id: "9",
    title: "Data de Competição Atual",
    body: "📅 Semi-Final, de 13 a 18 de Março (até às 20h00)",
    date: "13 de Março",
    time: "15:00",
  },
  {
    id: "10",
    title: "Data de Competição Atual",
    body: "📅 Semi-Final, de 13 a 18 de Março (até às 20h00)",
    date: "15 de Março",
    time: "15:00",
  },
  {
    id: "11",
    title: "Cubic Portugal League",
    body: "Último dia para submeter Resultados dos Confrontos da Semi-Final. Despacha-te!",
    date: "18 de Março",
    time: "10:00",
  },
  {
    id: "12",
    title: "Cubic Portugal League",
    body: "Só tens mais 5 horas para submeter os Resultados...",
    date: "18 de Março",
    time: "15:00",
  },
  {
    id: "13",
    title: "Data de Competição Atual",
    body: "📅 Confronto do 3º Lugar, de 19 a 22 de Março (até às 20h00)",
    date: "19 de Março",
    time: "15:00",
  },
  {
    id: "14",
    title: "Data de Competição Atual",
    body: "📅 Confronto do 3º Lugar, de 19 a 22 de Março (até às 20h00)",
    date: "21 de Março",
    time: "15:00",
  },
  {
    id: "15",
    title: "Cubic Portugal League",
    body: "Último dia para submeter os Resultados do Confronto do 3º Lugar. Despacha-te!",
    date: "22 de Março",
    time: "10:00",
  },
  {
    id: "16",
    title: "Cubic Portugal League",
    body: "Só tens mais 5 horas para submeter os Resultados...",
    date: "22 de Março",
    time: "15:00",
  },
  {
    id: "17",
    title: "Data de Competição Atual",
    body: "📅 Final, de 23 a 27 de Março (até às 20h00)",
    date: "23 de Março",
    time: "15:00",
  },
  {
    id: "18",
    title: "Data de Competição Atual",
    body: "📅 Final, de 23 a 27 de Março (até às 20h00)",
    date: "25 de Março",
    time: "15:00",
  },
  {
    id: "19",
    title: "Cubic Portugal League",
    body: "Último dia para submeter os Resultados da Final. Despacha-te!",
    date: "27 de Março",
    time: "10:00",
  },
  {
    id: "20",
    title: "Cubic Portugal League",
    body: "Só tens mais 5 horas para submeter os Resultados...",
    date: "27 de Março",
    time: "15:00",
  },
  {
    id: "21",
    title: "Cubic Portugal League",
    body: "Obrigado por teres feito parte da CPL nesta Edição, espero contar contigo novamente na próxima!",
    date: "28 de Março",
    time: "10:00",
  },
  {
    id: "22",
    title: "Cubic Portugal League",
    body: "Os Resultados Finais da Edição serão divulgados em breve!",
    date: "28 de Março",
    time: "15:00",
  },
  {
    id: "23",
    title: "Cubic Portugal League",
    body: "Vejo-te em breve, Cubista!",
    date: "28 de Março",
    time: "20:00",
  },
];

export default function NotificationsHistoryScreen() {
  const router = useRouter();
  const colors = useColors();

  // Função para converter data em formato "DD de Mês" para objeto Date
  const parseNotificationDate = (dateStr: string, timeStr: string) => {
    const months: { [key: string]: number } = {
      Janeiro: 0, Fevereiro: 1, Março: 2, Abril: 3, Maio: 4, Junho: 5,
      Julho: 6, Agosto: 7, Setembro: 8, Outubro: 9, Novembro: 10, Dezembro: 11,
    };
    const [day, , month] = dateStr.split(" ");
    const [hour, minute] = timeStr.split(":");
    const monthIndex = months[month];
    return new Date(2026, monthIndex, parseInt(day), parseInt(hour), parseInt(minute), 0);
  };

  // Filtrar apenas notificações cuja data já passou
  const now = new Date();
  const pastNotifications = notificationsHistory.filter((notification) => {
    const notificationDate = parseNotificationDate(notification.date, notification.time);
    return notificationDate <= now;
  });

  return (
    <ScreenContainer className="p-4">
      <View className="flex-row items-center justify-between mb-6">
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
        >
          <Text className="text-2xl">←</Text>
        </Pressable>
        <Text className="text-2xl font-bold text-foreground">Histórico de Notificações</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        {pastNotifications.length === 0 ? (
          <View className="items-center justify-center py-12">
            <Text className="text-muted text-center">Nenhuma notificação ainda. Volta mais tarde!</Text>
          </View>
        ) : (
          pastNotifications.map((notification) => (
            <View
              key={notification.id}
              className="mb-4 p-4 rounded-lg border border-border"
              style={{ backgroundColor: colors.surface }}
            >
              <View className="flex-row justify-between items-start mb-2">
                <Text className="text-lg font-bold text-foreground flex-1">
                  {notification.title}
                </Text>
                <Text className="text-xs text-muted ml-2">
                  {notification.date} às {notification.time}
                </Text>
              </View>
              <Text className="text-sm text-muted leading-relaxed">
                {notification.body}
              </Text>
            </View>
          ))
        )}
      </ScrollView>
    </ScreenContainer>
  );
}
