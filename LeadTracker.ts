export interface LeadHistoryItem {
  id: string;
  leadId: string;
  event: string;
  timestamp: string;
}

export class LeadTracker {
  getHistory(leadId: string): LeadHistoryItem[] {
    const historicalEntries: Record<string, LeadHistoryItem[]> = {
      l1: [
        { id: 'h1', leadId: 'l1', event: 'Received initial WhatsApp query regarding v37 system pricing', timestamp: '2 hours ago' },
        { id: 'h2', leadId: 'l1', event: 'Sent proposal email via OmniRouter gateway', timestamp: '1 hour ago' }
      ],
      l2: [
        { id: 'h3', leadId: 'l2', event: 'Lead matched via Instagram Lead AD Campaign', timestamp: '1 day ago' },
        { id: 'h4', leadId: 'l2', event: 'Assigned to active campaign dispatcher queue', timestamp: 'Yesterday' }
      ],
      l3: [
        { id: 'h5', leadId: 'l3', event: 'Invoice generation processed via Business Center', timestamp: '3 days ago' },
        { id: 'h6', leadId: 'l3', event: 'Deal Closed. Active status logged inside local CRM storage', timestamp: '2 days ago' }
      ]
    };
    return historicalEntries[leadId] || [
      { id: Date.now().toString(), leadId, event: 'System generated lead verification tick.', timestamp: 'Just now' }
    ];
  }
}
