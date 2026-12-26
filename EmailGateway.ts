export interface EmailMessage {
  to: string;
  subject: string;
  body: string;
}

export class EmailGateway {
  async sendEmail(to: string, subject: string, body: string): Promise<boolean> {
    console.log(`[Email Gateway] Mailing ${to} | Subject: "${subject}" | Content length: ${body.length}`);
    return true;
  }

  async parseIncoming(rawEmail: string) {
    return {
      from: "client@example.com",
      subject: "Inquiry about JSJ Business Suite",
      body: rawEmail,
      receivedAt: new Date().toISOString()
    };
  }
}
