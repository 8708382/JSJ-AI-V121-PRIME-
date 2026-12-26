export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "info" | "success" | "warning" | "alert";
  read: boolean;
  timestamp: string;
}

export class NotificationHub {
  private notifications: NotificationItem[] = [];

  constructor() {
    this.notifications = [
      {
        id: "notif_1",
        title: "Brain X Activated",
        message: "Cognitive Core v39 Multimodal Brain running optimally under primary owner constraints.",
        type: "success",
        read: false,
        timestamp: new Date().toISOString()
      }
    ];
  }

  public getNotifications(): NotificationItem[] {
    return this.notifications;
  }

  public dispatch(title: string, message: string, type: NotificationItem["type"] = "info"): NotificationItem {
    const item: NotificationItem = {
      id: "notif_" + Math.random().toString(36).substr(2, 9),
      title,
      message,
      type,
      read: false,
      timestamp: new Date().toISOString()
    };
    this.notifications.unshift(item);
    return item;
  }

  public markAsRead(id: string) {
    const item = this.notifications.find(n => n.id === id);
    if (item) {
      item.read = true;
    }
  }

  public markAllAsRead() {
    this.notifications.forEach(n => n.read = true);
  }
}
