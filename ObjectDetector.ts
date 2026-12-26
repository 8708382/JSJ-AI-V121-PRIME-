export interface VisionObject {
  id: string;
  name: string;
  confidence: number;
  x: string;
  y: string;
  w: string;
  h: string;
}

export class ObjectDetector {
  detect(sampleType: 'dashboard' | 'invoice' | 'logo'): VisionObject[] {
    if (sampleType === 'dashboard') {
      return [
        { id: 'v1', name: 'Dashboard Layout Header', confidence: 99.4, x: '5%', y: '5%', w: '90%', h: '12%' },
        { id: 'v2', name: 'Interactive Graph Widget', confidence: 97.2, x: '10%', y: '25%', w: '50%', h: '45%' },
        { id: 'v3', name: 'Secure Port 3000 Indicator', confidence: 98.9, x: '65%', y: '25%', w: '25%', h: '20%' },
        { id: 'v4', name: 'Action Controls Container', confidence: 95.1, x: '65%', y: '55%', w: '25%', h: '35%' }
      ];
    } else if (sampleType === 'invoice') {
      return [
        { id: 'v11', name: 'Invoice Header & Logo', confidence: 98.5, x: '8%', y: '8%', w: '40%', h: '20%' },
        { id: 'v12', name: 'Billing Particulars Details', confidence: 97.9, x: '8%', y: '35%', w: '84%', h: '30%' },
        { id: 'v13', name: 'Total Price calculations sum', confidence: 99.2, x: '60%', y: '72%', w: '32%', h: '15%' }
      ];
    } else {
      return [
        { id: 'v21', name: 'Royal Crown Logo Crest', confidence: 99.8, x: '30%', y: '20%', w: '40%', h: '40%' },
        { id: 'v22', name: 'Brand Name: JSJ AI PRO', confidence: 99.2, x: '20%', y: '68%', w: '60%', h: '15%' }
      ];
    }
  }
}
