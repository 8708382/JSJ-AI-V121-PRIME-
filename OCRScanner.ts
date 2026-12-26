export class OCRScanner {
  scanText(sampleType: 'dashboard' | 'invoice' | 'logo'): string {
    const dictionary = {
      dashboard: "JSJ AUTOMONOMUS CORE v35 • PORT: 3000 SECURE • CLOUD STORAGE CAP: 15GB • STATUS: OPTIMAL",
      invoice: "JSJ VENTURES LTD. • INVOICE NO: #2026-035 • HOURS CHARGED: 45hrs • TAX RATE: 18% • TOTAL BILL: $5,625",
      logo: "JSJ AI BRAND LABS • LOGO MARKER • HIGH-FIDELITY DESIGN ASSET • ROYAL INDIGO EMBLEM"
    };
    return dictionary[sampleType] || "JSJ AI v35 SECURE STANDBY CORE";
  }
}
