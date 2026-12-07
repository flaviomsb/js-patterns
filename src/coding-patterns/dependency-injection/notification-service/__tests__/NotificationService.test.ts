import { EmailProvider } from '../EmailProvider';
import type { NotificationProvider } from '../NotificationProvider';
import { SmsProvider } from '../SmsProvider';
import { emailNotificationService, smsNotificationService } from '../bootstrap';

function spyOnSendNotification(prototype: NotificationProvider) {
  const spiedSendNotification = jest.spyOn(prototype, 'sendNotification');
  return spiedSendNotification;
}

const consoleSpy = jest.spyOn(console, 'log').mockImplementation();

describe('NotificationService', () => {
  afterEach(() => {
    consoleSpy.mockClear();
  });

  afterAll(() => {
    consoleSpy.mockRestore();
  });

  test('should send email', () => {
    const spiedEmailNotification = spyOnSendNotification(
      EmailProvider.prototype,
    );
    emailNotificationService.send('jdoe@test.email', 'Email body');

    expect(spiedEmailNotification).toHaveBeenCalledWith(
      'jdoe@test.email',
      'Email body',
    );

    spiedEmailNotification.mockRestore();
  });

  test('should send sms', () => {
    const spiedSmsNotification = spyOnSendNotification(SmsProvider.prototype);
    smsNotificationService.send('+01528442319908', 'Sms message');

    expect(spiedSmsNotification).toHaveBeenCalledWith(
      '+01528442319908',
      'Sms message',
    );

    spiedSmsNotification.mockRestore();
  });
});
