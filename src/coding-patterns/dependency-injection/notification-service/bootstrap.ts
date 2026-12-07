import { EmailProvider } from './EmailProvider';
import { NotificationService } from './NotificationService';
import { SmsProvider } from './SmsProvider';

const emailProvider = new EmailProvider();
const smsProvider = new SmsProvider();

const emailNotificationService = new NotificationService(emailProvider);
const smsNotificationService = new NotificationService(smsProvider);

export { emailNotificationService, smsNotificationService };
