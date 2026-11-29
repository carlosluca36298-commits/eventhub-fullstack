import nodemailer from 'nodemailer';
import { config } from '../config/config.js';

class EmailService {
  constructor() {
    this.transporter = null;
    this.initTransporter();
  }

  async initTransporter() {
    if (config.smtp.host && config.smtp.user && config.smtp.pass) {
      this.transporter = nodemailer.createTransport({
        host: config.smtp.host,
        port: config.smtp.port,
        secure: config.smtp.secure,
        auth: {
          user: config.smtp.user,
          pass: config.smtp.pass
        }
      });
      console.log('[EmailService] Transporter SMTP configurado con host:', config.smtp.host);
    } else {
      // Modo desarrollo / pruebas sin credenciales SMTP configuradas
      // Generamos una cuenta de prueba en Ethereal para que funcione inmediatamente
      try {
        const testAccount = await nodemailer.createTestAccount();
        this.transporter = nodemailer.createTransport({
          host: 'smtp.ethereal.email',
          port: 587,
          secure: false,
          auth: {
            user: testAccount.user,
            pass: testAccount.pass
          }
        });
        console.log('[EmailService] Usando cuenta de prueba Ethereal:', testAccount.user);
      } catch (err) {
        console.warn('[EmailService] No se pudo inicializar Ethereal, los correos se simularán por consola:', err.message);
      }
    }
  }

  async sendVerificationEmail(toEmail, userName, verificationToken) {
    if (!this.transporter) {
      await this.initTransporter();
    }

    const verificationUrl = `${config.clientUrl}/verify-email/${verificationToken}`;

    const mailOptions = {
      from: config.smtp.from,
      to: toEmail,
      subject: '¡Verifica tu cuenta en EventHub!',
      html: `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background-color: #ffffff;">
          <div style="text-align: center; margin-bottom: 24px;">
            <h1 style="color: #4f46e5; margin: 0; font-size: 28px;">EventHub</h1>
            <p style="color: #64748b; margin-top: 4px;">Plataforma de Gestión de Eventos</p>
          </div>
          
          <h2 style="color: #1e293b; font-size: 20px;">¡Hola, ${userName}!</h2>
          <p style="color: #475569; line-height: 1.6;">
            Gracias por registrarte en EventHub. Para completar la activación de tu cuenta y comenzar a explorar o crear eventos, por favor confirma tu dirección de correo electrónico haciendo clic en el siguiente botón:
          </p>

          <div style="text-align: center; margin: 32px 0;">
            <a href="${verificationUrl}" style="background-color: #4f46e5; color: #ffffff; text-decoration: none; padding: 14px 28px; border-radius: 8px; font-weight: bold; font-size: 16px; display: inline-block;">
              Verificar mi cuenta
            </a>
          </div>

          <p style="color: #64748b; font-size: 14px; line-height: 1.5;">
            Si el botón no funciona, también puedes copiar y pegar el siguiente enlace en tu navegador:<br/>
            <a href="${verificationUrl}" style="color: #4f46e5; word-break: break-all;">${verificationUrl}</a>
          </p>

          <div style="margin-top: 32px; padding-top: 16px; border-top: 1px solid #e2e8f0; color: #94a3b8; font-size: 12px; text-align: center;">
            <p>Este enlace expirará en 24 horas. Si no solicitaste este registro, puedes ignorar este mensaje con seguridad.</p>
          </div>
        </div>
      `
    };

    try {
      if (this.transporter) {
        const info = await this.transporter.sendMail(mailOptions);
        console.log(`[EmailService] Correo enviado a ${toEmail}. MessageId: ${info.messageId}`);
        const previewUrl = nodemailer.getTestMessageUrl(info);
        if (previewUrl) {
          console.log(`[EmailService] 🔗 Vista previa en Ethereal: ${previewUrl}`);
        }
        return { success: true, messageId: info.messageId, previewUrl };
      } else {
        console.log(`[EmailService - MOCK] Correo de verificación para ${toEmail}`);
        console.log(`[EmailService - MOCK] Enlace de activación: ${verificationUrl}`);
        return { success: true, mockUrl: verificationUrl };
      }
    } catch (error) {
      console.error('[EmailService] Error al enviar correo:', error.message);
      // No bloqueamos el flujo si el SMTP falla en pruebas locales, logueamos el enlace
      console.log(`[EmailService] ⚠️ Enlace de activación de respaldo: ${verificationUrl}`);
      return { success: false, fallbackUrl: verificationUrl, error: error.message };
    }
  }
}

export const emailService = new EmailService();
