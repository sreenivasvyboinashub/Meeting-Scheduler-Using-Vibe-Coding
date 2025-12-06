export interface FileData {
  name: string;
  mimeType: string;
  data: string; // base64
}

export interface AgendaItem {
  id: string;
  topic: string;
  durationMinutes: number;
  description: string;
  owner: string;
}

export interface Stakeholder {
  name: string;
  role: string;
}

export interface MeetingAgenda {
  title: string;
  overview: string;
  stakeholders: Stakeholder[];
  agendaItems: AgendaItem[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}