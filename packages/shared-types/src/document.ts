export interface FileData {
  name: string;
  type: string;
  data: string; // Base64
}

export type DocumentType = 
  | 'service_charge_summary'
  | 'detailed_accounts'
  | 'invoice'
  | 'other';
