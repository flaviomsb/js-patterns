import type { NotificationProvider } from './NotificationProvider';

export class EmailProvider implements NotificationProvider {
  sendNotification(recipient: string, message: string): void {
    console.log('Email sent to:', recipient, '\ncontent:', message);
  }
}
