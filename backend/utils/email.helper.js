const createTransporter= require('../config/nodeMailer.js')

const sendEmail = async ({ to, subject, html, text }) => {
  if (!to) throw new Error("Recipient email is required.");
  if (!subject) throw new Error("Email subject is required.");
  if (!html && !text) throw new Error("Email content is required.");

  try {
    const { transporter, senderEmail } = await createTransporter();

    const info = await transporter.sendMail({
      from: `"Mart" <${senderEmail}>`,
      to,
      subject,
      html,
      text,
    });

    console.log(`[Email] Sent successfully to ${to}: ${info.messageId}`);
    return info;
  } catch (error) {
    console.error(`[Email] Failed to send to ${to}:`, error.message);
    throw error;
  }
};

exports.sendEmail = sendEmail;

exports.sendCustomerVerificationEmail = async ({ user, url }) => {
  const currentYear = new Date().getFullYear();
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Verify Your Email</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
        body { margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f4f7f9; color: #1a1a1a; }
        .wrapper { width: 100%; table-layout: fixed; background-color: #f4f7f9; padding-bottom: 40px; }
        .main { background-color: #ffffff; margin: 0 auto; width: 100%; max-width: 600px; border-spacing: 0; color: #1a1a1a; border-radius: 12px; overflow: hidden; margin-top: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
        .header { background: #0f3422; padding: 40px 0; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px; }
        .content { padding: 48px 40px; }
        .content h2 { font-size: 24px; font-weight: 700; margin-top: 0; color: #111827; }
        .content p { font-size: 16px; line-height: 1.6; color: #4b5563; margin-bottom: 24px; }
        .btn-container { text-align: center; margin: 32px 0; }
        .btn { background-color: #10b981; color: #ffffff !important; padding: 16px 32px; text-decoration: none; border-radius: 8px; font-weight: 600; font-size: 16px; display: inline-block; transition: background-color 0.2s; }
        .footer { padding: 32px 40px; text-align: center; font-size: 13px; color: #9ca3af; line-height: 1.5; }
        .divider { height: 1px; background-color: #e5e7eb; margin: 0 40px; }
        .url-text { word-break: break-all; color: #6366f1; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <center>
          <table class="main">
            <tr>
              <td class="header">
                <h1>Mart</h1>
              </td>
            </tr>
            <tr>
              <td class="content">
                <h2>Verify your email</h2>
                <p>Hi <strong>${user.firstName} ${user.lastName || "there"}</strong>,</p>
                <p>Welcome to <strong>Mart</strong>! We're excited to have you join our community of wellness and beauty enthusiasts. To get started, please confirm your email address by clicking the button below.</p>
                <table border="0" cellpadding="0" cellspacing="0" style="border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: 100%; margin-top: 32px; margin-bottom: 32px;">
                  <tr>
                    <td align="center">
                      <table border="0" cellpadding="0" cellspacing="0" style="border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: auto;">
                        <tr>
                          <td style="font-family: 'Inter', sans-serif; font-size: 16px; vertical-align: top; background-color: #10b981; border-radius: 8px; text-align: center;">
                            <a href="${encodeURI(url)}" target="_blank" style="display: inline-block; color: #ffffff !important; background-color: #10b981; border: solid 1px #10b981; border-radius: 8px; box-sizing: border-box; cursor: pointer; text-decoration: none; font-size: 16px; font-weight: bold; margin: 0; padding: 16px 40px; border-color: #10b981;">Verify My Account</a>
                          </td>
                        </tr>
                      </table>
                    </td>
                  </tr>
                </table>
                <p>This verification link will expire in 24 hours. If you didn't create an account with us, please ignore this email.</p>
                <p>Stay radiant,<br>The Mart Team</p>
              </td>
            </tr>
            <tr>
              <td class="divider"></td>
            </tr>
            <tr>
              <td class="footer">
                <p>If you're having trouble with the button, copy and paste this URL into your web browser:</p>
                <p class="url-text">${encodeURI(url)}</p>
                <p>&copy; ${currentYear} Mart. All rights reserved.</p>
              </td>
            </tr>
          </table>
        </center>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: user.email,
    subject: "Verify your Mart account",
    html,
    text: `Hi ${user.firstName || user.email},\n\nVerify your email here: ${url}\n\nThis link expires in 24 hours.`,
  });
};
exports.sendPasswordResetOtpEmail = async ({ user, otp }) => {
  const currentYear = new Date().getFullYear();
  const html = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Reset Your Password</title>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap');
        body { margin: 0; padding: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; background-color: #f4f7f9; color: #1a1a1a; }
        .wrapper { width: 100%; table-layout: fixed; background-color: #f4f7f9; padding-bottom: 40px; }
        .main { background-color: #ffffff; margin: 0 auto; width: 100%; max-width: 600px; border-spacing: 0; color: #1a1a1a; border-radius: 12px; overflow: hidden; margin-top: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); }
        .header { background: #0f3422; padding: 40px 0; text-align: center; }
        .header h1 { color: #ffffff; margin: 0; font-size: 28px; font-weight: 700; letter-spacing: -0.5px; }
        .content { padding: 48px 40px; }
        .content h2 { font-size: 24px; font-weight: 700; margin-top: 0; color: #111827; }
        .content p { font-size: 16px; line-height: 1.6; color: #4b5563; margin-bottom: 24px; }
        .otp-box { background-color: #f3f4f6; border: 1px dashed #10b981; border-radius: 8px; padding: 20px 32px; font-size: 32px; font-weight: 700; letter-spacing: 8px; color: #0f3422; display: inline-block; }
        .footer { padding: 32px 40px; text-align: center; font-size: 13px; color: #9ca3af; line-height: 1.5; }
        .divider { height: 1px; background-color: #e5e7eb; margin: 0 40px; }
      </style>
    </head>
    <body>
      <div class="wrapper">
        <center>
          <table class="main">
            <tr>
              <td class="header">
                <h1>Mart</h1>
              </td>
            </tr>
            <tr>
              <td class="content">
                <h2>Reset your password</h2>
                <p>Hi <strong>${user.firstName} ${user.lastName || "there"}</strong>,</p>
                <p>We received a request to reset the password for your <strong>Mart</strong> account. Use the verification code below to complete your password reset:</p>
                <table border="0" cellpadding="0" cellspacing="0" style="border-collapse: separate; mso-table-lspace: 0pt; mso-table-rspace: 0pt; width: 100%; margin-top: 32px; margin-bottom: 32px;">
                  <tr>
                    <td align="center">
                      <div class="otp-box">${otp}</div>
                    </td>
                  </tr>
                </table>
                <p>This code will expire in 10 minutes. For your security, do not share this code with anyone.</p>
                <p>If you didn't request a password reset, you can safely ignore this email—your password will remain unchanged.</p>
                <p>Stay radiant,<br>The Mart Team</p>
              </td>
            </tr>
            <tr>
              <td class="divider"></td>
            </tr>
            <tr>
              <td class="footer">
                <p>Need help? Contact our support team if you have any concerns about your account security.</p>
                <p>&copy; ${currentYear} Mart. All rights reserved.</p>
              </td>
            </tr>
          </table>
        </center>
      </div>
    </body>
    </html>
  `;

  return sendEmail({
    to: user.email,
    subject: "Reset your Mart password",
    html,
    text: `Hi ${user.firstName || user.email},\n\nYour password reset verification code is: ${otp}\n\nThis code expires in 10 minutes. If you didn't request this, please ignore this email.`,
  });
};