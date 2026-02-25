import * as Notifications from "expo-notifications";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

interface ScheduledNotification {
  date: number;
  month: number;
  hour: number;
  minute: number;
  title: string;
  body: string;
}

const notifications: ScheduledNotification[] = [
  { date: 25, month: 2, hour: 10, minute: 0, title: "Cubic Portugal League", body: "Faltam 4 dias para o início da 2ª Edição da CPL! Revê o Regulamento!" },
  { date: 25, month: 2, hour: 15, minute: 0, title: "Cubic Portugal League", body: "Já reviste o Regulamento da CPL? Faltam 4 dias, é melhor não arriscar..." },
  { date: 25, month: 2, hour: 20, minute: 0, title: "Cubic Portugal League", body: "Revê o Regulamento para não teres possíveis problemas no início do Campeonato." },
  { date: 1, month: 3, hour: 15, minute: 0, title: "Data de Competição Atual", body: "📅 Fase de Grupos, de 1 a 12 de Março (até às 20h00)" },
  { date: 5, month: 3, hour: 15, minute: 0, title: "Data de Competição Atual", body: "📅 Fase de Grupos, de 1 a 12 de Março (até às 20h00)" },
  { date: 10, month: 3, hour: 15, minute: 0, title: "Data de Competição Atual", body: "📅 Fase de Grupos, de 1 a 12 de Março (até às 20h00)" },
  { date: 12, month: 3, hour: 10, minute: 0, title: "Cubic Portugal League", body: "Último dia para submeter Resultados dos Confrontos da Fase de Grupos! Despacha-te!" },
  { date: 12, month: 3, hour: 15, minute: 0, title: "Cubic Portugal League", body: "Só tens mais 5 horas para submeter os Resultados..." },
  { date: 13, month: 3, hour: 15, minute: 0, title: "Data de Competição Atual", body: "📅 Semi-Final, de 13 a 18 de Março (até às 20h00)" },
  { date: 15, month: 3, hour: 15, minute: 0, title: "Data de Competição Atual", body: "📅 Semi-Final, de 13 a 18 de Março (até às 20h00)" },
  { date: 18, month: 3, hour: 10, minute: 0, title: "Cubic Portugal League", body: "Último dia para submeter Resultados dos Confrontos da Semi-Final. Despacha-te!" },
  { date: 18, month: 3, hour: 15, minute: 0, title: "Cubic Portugal League", body: "Só tens mais 5 horas para submeter os Resultados..." },
  { date: 19, month: 3, hour: 15, minute: 0, title: "Data de Competição Atual", body: "📅 Confronto do 3º Lugar, de 19 a 22 de Março (até às 20h00)" },
  { date: 21, month: 3, hour: 15, minute: 0, title: "Data de Competição Atual", body: "📅 Confronto do 3º Lugar, de 19 a 22 de Março (até às 20h00)" },
  { date: 22, month: 3, hour: 10, minute: 0, title: "Cubic Portugal League", body: "Último dia para submeter os Resultados do Confronto do 3º Lugar. Despacha-te!" },
  { date: 22, month: 3, hour: 15, minute: 0, title: "Cubic Portugal League", body: "Só tens mais 5 horas para submeter os Resultados..." },
  { date: 23, month: 3, hour: 15, minute: 0, title: "Data de Competição Atual", body: "📅 Final, de 23 a 27 de Março (até às 20h00)" },
  { date: 25, month: 3, hour: 15, minute: 0, title: "Data de Competição Atual", body: "📅 Final, de 23 a 27 de Março (até às 20h00)" },
  { date: 27, month: 3, hour: 10, minute: 0, title: "Cubic Portugal League", body: "Último dia para submeter os Resultados da Final. Despacha-te!" },
  { date: 27, month: 3, hour: 15, minute: 0, title: "Cubic Portugal League", body: "Só tens mais 5 horas para submeter os Resultados..." },
  { date: 28, month: 3, hour: 10, minute: 0, title: "Cubic Portugal League", body: "Obrigado por teres feito parte da CPL nesta Edição, espero contar contigo novamente na próxima!" },
  { date: 28, month: 3, hour: 15, minute: 0, title: "Cubic Portugal League", body: "Os Resultados Finais da Edição serão divulgados em breve!" },
  { date: 28, month: 3, hour: 20, minute: 0, title: "Cubic Portugal League", body: "Vejo-te em breve, Cubista!" },
];

export async function scheduleAllNotifications() {
  try {
    const alreadyScheduled = await Notifications.getAllScheduledNotificationsAsync();
    if (alreadyScheduled.length > 0) {
      console.log(`Já existem ${alreadyScheduled.length} notificações agendadas, a ignorar.`);
      return;
    }

    for (const notification of notifications) {
      const triggerDate = new Date(2026, notification.month - 1, notification.date, notification.hour, notification.minute, 0);
      
      // Só agenda se a data for no futuro
      if (triggerDate.getTime() > Date.now()) {
        await Notifications.scheduleNotificationAsync({
          content: {
            title: notification.title,
            body: notification.body,
            sound: true,
            badge: 1,
          },
          trigger: {
            type: "date",
            date: triggerDate,
          } as any,
        });
      }
    }

    console.log("Notificações agendadas com sucesso!");
  } catch (error) {
    console.error("Erro ao agendar notificações:", error);
  }
}

export async function requestNotificationPermissions() {
  try {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== "granted") {
      console.warn("Permissão de notificações não concedida");
      return false;
    }
    return true;
  } catch (error) {
    console.error("Erro ao solicitar permissões de notificações:", error);
    return false;
  }
}
