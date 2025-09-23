import nodemailer from 'nodemailer';
import { EMAIL_HOST, EMAIL_PASS, EMAIL_PORT, EMAIL_SENDER_ADDRESS, EMAIL_USER } from '../secrets';
import createHttpError from 'http-errors';

type Attachment = {
  filename: string;
  content: Buffer;
};

let transport = nodemailer.createTransport({
  host: EMAIL_HOST,
  port: Number(EMAIL_PORT),
  secure: true,
  auth: {
    user: EMAIL_USER,
    pass: EMAIL_PASS,
  },
});

export const sendEmail = async (
  to: string,
  subject: string,
  text: string,
  attachments?: Attachment[],
) => {
  const mailOptions = {
    from: EMAIL_SENDER_ADDRESS,
    to,
    subject,
    html: text,
    attachments,
  };

  try {
    const info = await transport.sendMail(mailOptions);
    return info;
  } catch (err: any) {
    throw createHttpError(400, err.message);
  }
};
