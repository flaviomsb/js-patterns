export interface NotificationProvider {
  sendNotification(recipient: string, message: string): void;
}

