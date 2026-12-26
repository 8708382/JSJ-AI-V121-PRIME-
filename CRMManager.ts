import { safeSetLocalStorage } from '../services/safeStorage';

export interface LeadItem {
  id: string;
  name: string;
  email: string;
  phone: string;
  dealSize: number;
  status: 'new' | 'contacted' | 'negotiating' | 'closed';
}

export class CRMManager {
  private key = 'jsj_crm_leads';

  getDefaultLeads(): LeadItem[] {
    return [
      { id: 'l1', name: "Kunal Sharma", email: "kunal@v37enterprise.com", phone: "+91 98765 43210", dealSize: 12500, status: 'negotiating' },
      { id: 'l2', name: "Aisha Roy", email: "roy.aisha@cloudlabs.in", phone: "+91 81234 56789", dealSize: 45000, status: 'new' },
      { id: 'l3', name: "Siddharth Malhotra", email: "sid@quantum-net.com", phone: "+91 70123 45678", dealSize: 8500, status: 'closed' }
    ];
  }

  getLeads(): LeadItem[] {
    if (typeof localStorage === 'undefined') return this.getDefaultLeads();
    try {
      const stored = localStorage.getItem(this.key);
      return stored ? JSON.parse(stored) : this.getDefaultLeads();
    } catch {
      return this.getDefaultLeads();
    }
  }

  saveLeads(leads: LeadItem[]) {
    if (typeof localStorage === 'undefined') return;
    safeSetLocalStorage(this.key, leads);
  }
}
