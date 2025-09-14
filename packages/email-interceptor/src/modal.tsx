import React, { useState, useEffect } from "react";
import { Clock, Mail, AlertTriangle } from "lucide-react";
import { EmailIssue, mockEmailIssues } from "./types";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "./components/ui/dialog";
import "./styles.css";

interface EmailInterceptorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const EmailInterceptorModal: React.FC<EmailInterceptorModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<"issues" | "history">("issues");
  const [emails, setEmails] = useState<EmailIssue[]>(mockEmailIssues);
  const [timeLeft, setTimeLeft] = useState<Record<string, string>>({});

  // Calculate time left for dismissed emails
  useEffect(() => {
    const updateTimeLeft = () => {
      const now = new Date();
      const newTimeLeft: Record<string, string> = {};

      emails.forEach((email) => {
        if (email.dismissedUntil) {
          const timeDiff = email.dismissedUntil.getTime() - now.getTime();
          if (timeDiff > 0) {
            const hours = Math.floor(timeDiff / (1000 * 60 * 60));
            const minutes = Math.floor(
              (timeDiff % (1000 * 60 * 60)) / (1000 * 60)
            );
            newTimeLeft[email.id] = `${hours}h ${minutes}m`;
          } else {
            // Dismissal period expired, remove from dismissed state
            setEmails((prev) =>
              prev.map((e) =>
                e.id === email.id
                  ? { ...e, dismissedAt: undefined, dismissedUntil: undefined }
                  : e
              )
            );
          }
        }
      });

      setTimeLeft(newTimeLeft);
    };

    updateTimeLeft();
    const interval = setInterval(updateTimeLeft, 60000); // Update every minute

    return () => clearInterval(interval);
  }, [emails]);

  const handleDismiss = (emailId: string) => {
    const now = new Date();
    const dismissedUntil = new Date(now.getTime() + 24 * 60 * 60 * 1000); // 24 hours from now

    setEmails((prev) =>
      prev.map((email) =>
        email.id === emailId
          ? { ...email, dismissedAt: now, dismissedUntil }
          : email
      )
    );
  };

  const activeIssues = emails.filter((email) => !email.dismissedAt);
  const dismissedIssues = emails.filter(
    (email) => email.dismissedAt && email.dismissedUntil
  );

  const formatTimestamp = (timestamp: Date) => {
    return timestamp.toLocaleString();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-h-[80vh] p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle className="flex items-center gap-3">
            <AlertTriangle className="w-6 h-6 text-red-500" />
            Email Interceptor
          </DialogTitle>
        </DialogHeader>

        {/* Tabs */}
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab("issues")}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === "issues"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Mail className="w-4 h-4" />
              Issues Found ({activeIssues.length})
            </div>
          </button>
          <button
            onClick={() => setActiveTab("history")}
            className={`flex-1 px-6 py-4 text-sm font-medium transition-colors ${
              activeTab === "history"
                ? "text-blue-600 border-b-2 border-blue-600 bg-blue-50 dark:bg-blue-900/20"
                : "text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
            }`}
          >
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-4 h-4" />
              History ({dismissedIssues.length})
            </div>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === "issues" ? (
            <div className="space-y-4">
              {activeIssues.length === 0 ? (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <Mail className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No active issues found</p>
                </div>
              ) : (
                activeIssues.map((email) => (
                  <div
                    key={email.id}
                    className="border rounded-lg p-4 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
                          <span className="font-medium">{email.email}</span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {formatTimestamp(email.timestamp)}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDismiss(email.id)}
                        className="ml-4 px-4 py-2 bg-red-500 text-white text-sm rounded-lg hover:bg-red-600 transition-colors"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          ) : (
            <div className="space-y-4">
              {dismissedIssues.length === 0 ? (
                <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                  <Clock className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No dismissed issues</p>
                </div>
              ) : (
                dismissedIssues.map((email) => (
                  <div
                    key={email.id}
                    className="border rounded-lg p-4 bg-gray-50 dark:bg-gray-800"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Mail className="w-4 h-4 text-gray-500 dark:text-gray-400 flex-shrink-0" />
                          <span className="font-medium text-gray-500 dark:text-gray-400">
                            {email.email}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          Dismissed: {formatTimestamp(email.dismissedAt!)}
                        </p>
                      </div>
                      <div className="ml-4 flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
                        <Clock className="w-4 h-4" />
                        <span>{timeLeft[email.id] || "Expired"}</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
};
