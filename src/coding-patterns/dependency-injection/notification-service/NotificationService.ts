import type { NotificationProvider } from './NotificationProvider';

export class NotificationService {
  public constructor(private readonly provider: NotificationProvider) {}

  public send(recipient: string, message: string): void {
    this.provider.sendNotification(recipient, message);
  }
}
