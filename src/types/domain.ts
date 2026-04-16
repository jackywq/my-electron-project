export interface UserInfo {
  id: string;
  name: string;
  roles: string[];
  token: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  tags: string[];
}

export interface ChatMessage {
  id: string;
  customerId: string;
  sender: "agent" | "customer";
  content: string;
  sentAt: string;
}

export interface WorkOrder {
  id: string;
  customerId: string;
  subject: string;
  status: "open" | "processing" | "closed";
  assignee: string;
}
