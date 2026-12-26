export interface InvoicePayload {
  clientName: string;
  items: Array<{ desc: string; rate: number; hours: number }>;
  taxRate: number; // e.g. 18 for GST
}

export class InvoiceGenerator {
  calculateTotal(payload: InvoicePayload): { subtotal: number; tax: number; total: number } {
    const subtotal = payload.items.reduce((acc, item) => acc + (item.rate * item.hours), 0);
    const tax = Math.round(subtotal * (payload.taxRate / 100));
    return {
      subtotal,
      tax,
      total: subtotal + tax
    };
  }

  generatePDFMock(payload: InvoicePayload): string {
    const { subtotal, tax, total } = this.calculateTotal(payload);
    
    return `==========================================\n` +
           `          JSJ AI OMNICONNECT INVOICE      \n` +
           `          VERSION 37.0 QUANTUM SHIELD     \n` +
           `==========================================\n` +
           `Client Name: ${payload.clientName}\n` +
           `Issued Date: ${new Date().toLocaleDateString()}\n` +
           `------------------------------------------\n` +
           payload.items.map(it => `* ${it.desc} - ${it.hours} hrs @ $${it.rate}/hr = $${it.rate * it.hours}`).join('\n') + `\n` +
           `------------------------------------------\n` +
           `Subtotal:      $${subtotal}\n` +
           `Tax (${payload.taxRate}%):   $${tax}\n` +
           `------------------------------------------\n` +
           `GRAND TOTAL:   $${total}\n` +
           `==========================================\n` +
           `Securely compiled on isolated port 3000\n` +
           `Authentication Signature: SECURE_V37_CORE\n` +
           `==========================================`;
  }
}
