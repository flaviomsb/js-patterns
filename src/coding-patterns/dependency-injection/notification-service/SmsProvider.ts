import type { NotificationProvider } from './NotificationProvider';

export class SmsProvider implements NotificationProvider {
  sendNotification(recipient: string, message: string): void {
    console.log('Sending SMS to:', recipient, 'Message content:', message);
  }
}
