export interface EmailIssue {
  id: string;
  email: string;
  timestamp: Date;
  dismissedAt?: Date;
  dismissedUntil?: Date;
}

export const mockEmailIssues: EmailIssue[] = [
  {
    id: "1",
    email: "phishing@fake-bank.com",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000), // 2 hours ago
  },
  {
    id: "2",
    email: "noreply@suspicious-site.net",
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000), // 4 hours ago
  },
  {
    id: "3",
    email: "admin@fake-paypal.com",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000), // 6 hours ago
  },
  {
    id: "4",
    email: "support@malicious-app.org",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000), // 8 hours ago
  },
  {
    id: "5",
    email: "security@fake-amazon.com",
    timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000), // 12 hours ago
  },
];
