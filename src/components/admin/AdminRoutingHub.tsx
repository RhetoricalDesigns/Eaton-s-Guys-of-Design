import React, { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Mail,
  Plus,
  Send,
  Trash2,
  UserPlus,
} from 'lucide-react';
import {
  FormEventKey,
  NotificationLogEntry,
  RecipientEmail,
  RoutingRule,
  StoreSettings,
} from '../../types';

interface AdminRoutingHubProps {
  recipients: RecipientEmail[];
  routingRules: RoutingRule[];
  notifications: NotificationLogEntry[];
  settings: StoreSettings;
  onSaveRecipients: (next: RecipientEmail[]) => void;
  onSaveRoutingRules: (next: RoutingRule[]) => void;
  onSendTestNotification: (eventKey: FormEventKey) => void;
  onUpdateNotification: (updated: NotificationLogEntry) => void;
  onClearReadNotifications: () => void;
  buildMailtoHref: (entry: NotificationLogEntry) => string;
}

export const AdminRoutingHub: React.FC<AdminRoutingHubProps> = ({
  recipients,
  routingRules,
  notifications,
  onSaveRecipients,
  onSaveRoutingRules,
  onSendTestNotification,
  onUpdateNotification,
  onClearReadNotifications,
  buildMailtoHref,
}) => {
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [testEventKey, setTestEventKey] =
    useState<FormEventKey>('commission_estimator');
  const [selectedNotifId, setSelectedNotifId] = useState<string | null>(
    notifications[0]?.id ?? null
  );
  const [logFilter, setLogFilter] = useState<'all' | 'unread'>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [testSentBanner, setTestSentBanner] = useState(false);

  const handleAddRecipient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEmail.trim() || !newName.trim()) return;
    const item: RecipientEmail = {
      id: `rec-${Date.now()}`,
      name: newName.trim(),
      role: newRole.trim() || 'Studio Team Member',
      email: newEmail.trim(),
      enabled: true,
    };
    onSaveRecipients([...recipients, item]);
    setNewName('');
    setNewRole('');
    setNewEmail('');
  };

  const handleToggleRecipientEnabled = (id: string) => {
    onSaveRecipients(
      recipients.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r))
    );
  };

  const handleUpdateRecipientField = (
    id: string,
    field: 'name' | 'role' | 'email',
    value: string
  ) => {
    onSaveRecipients(
      recipients.map((r) => (r.id === id ? { ...r, [field]: value } : r))
    );
  };

  const handleDeleteRecipient = (id: string) => {
    onSaveRecipients(recipients.filter((r) => r.id !== id));
    onSaveRoutingRules(
      routingRules.map((rule) => ({
        ...rule,
        toRecipientIds: rule.toRecipientIds.filter((rid) => rid !== id),
        ccRecipientIds: rule.ccRecipientIds.filter((rid) => rid !== id),
      }))
    );
  };

  const toggleRuleRecipient = (
    eventKey: FormEventKey,
    listKey: 'toRecipientIds' | 'ccRecipientIds',
    recipientId: string
  ) => {
    onSaveRoutingRules(
      routingRules.map((rule) => {
        if (rule.eventKey !== eventKey) return rule;
        const current = rule[listKey];
        const exists = current.includes(recipientId);
        const updatedList = exists
          ? current.filter((id) => id !== recipientId)
          : [...current, recipientId];
        return { ...rule, [listKey]: updatedList };
      })
    );
  };

  const updateRuleField = (
    eventKey: FormEventKey,
    patch: Partial<RoutingRule>
  ) => {
    onSaveRoutingRules(
      routingRules.map((r) => (r.eventKey === eventKey ? { ...r, ...patch } : r))
    );
  };

  const filteredLogs = notifications.filter((n) =>
    logFilter === 'unread' ? !n.read : true
  );
  const selectedNotif =
    notifications.find((n) => n.id === selectedNotifId) ?? filteredLogs[0] ?? null;

  const handleCopyFormattedEmail = async (entry: NotificationLogEntry) => {
    const detailsText = Object.entries(entry.payloadDetails)
      .map(([k, v]) => `${k}: ${v}`)
      .join('\n');
    const formatted = [
      `TO: ${entry.routedToEmails.join(', ')}`,
      entry.routedCcEmails.length > 0
        ? `CC: ${entry.routedCcEmails.join(', ')}`
        : null,
      `SUBJECT: ${entry.resolvedSubject}`,
      `DATE: ${new Date(entry.createdAt).toLocaleString('en-ZA')}`,
      '',
      entry.payloadSummary,
      '',
      `Client: ${entry.customerName}`,
      entry.customerEmail ? `Email: ${entry.customerEmail}` : null,
      entry.customerPhone ? `Phone: ${entry.customerPhone}` : null,
      '',
      detailsText,
    ]
      .filter((line) => line !== null)
      .join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(entry.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      // Clipboard API fallback ignored cleanly
    }
  };

  return (
    <div className="space-y-8">
      {/* Page Header + Test Trigger */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-6 border-b border-[#d8d0c2]">
        <div>
          <p className="text-[11px] uppercase tracking-[0.16em] text-[#b47b32] font-medium">
            Email Routing, Merge Tags & Outbox
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl text-[#1d211e] mt-1">
            Form Routing & Notification Center
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={testEventKey}
            onChange={(e) => setTestEventKey(e.target.value as FormEventKey)}
            className="px-3 py-2 bg-[#fffdf8] border border-[#d8d0c2] text-xs"
          >
            {routingRules.map((rule) => (
              <option key={rule.eventKey} value={rule.eventKey}>
                {rule.label}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              onSendTestNotification(testEventKey);
              setTestSentBanner(true);
              setTimeout(() => setTestSentBanner(false), 2500);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium cursor-pointer whitespace-nowrap"
          >
            <Send className="w-3.5 h-3.5" />
            <span>
              {testSentBanner ? 'Test Dispatched!' : 'Send Test Notification'}
            </span>
          </button>
        </div>
      </div>

      {/* 1. RECIPIENT & ROUTING DIRECTORY */}
      <section className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-5">
        <div className="pb-3 border-b border-[#d8d0c2]">
          <h2 className="font-serif text-2xl text-[#1d211e]">
            01. Recipient & Team Email Directory
          </h2>
          <p className="text-xs text-[#656a63] mt-1">
            Add, edit, enable, or disable recipient email addresses used by
            storefront forms and checkout alerts.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#f4efe5] text-[#656a63] uppercase tracking-[0.12em] border-b border-[#d8d0c2]">
              <tr>
                <th className="py-2.5 px-3 font-medium">Active</th>
                <th className="py-2.5 px-3 font-medium">Recipient Name</th>
                <th className="py-2.5 px-3 font-medium">Role / Desk</th>
                <th className="py-2.5 px-3 font-medium">Email Address</th>
                <th className="py-2.5 px-3 font-medium text-right">Remove</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#d8d0c2]">
              {recipients.map((rec) => (
                <tr key={rec.id}>
                  <td className="py-2.5 px-3">
                    <button
                      type="button"
                      onClick={() => handleToggleRecipientEnabled(rec.id)}
                      className={`px-2.5 py-1 text-[11px] font-medium cursor-pointer ${
                        rec.enabled
                          ? 'bg-[#173d31] text-[#fffdf8]'
                          : 'bg-[#d8d0c2]/60 text-[#656a63]'
                      }`}
                    >
                      {rec.enabled ? 'Enabled' : 'Disabled'}
                    </button>
                  </td>
                  <td className="py-2.5 px-3">
                    <input
                      type="text"
                      value={rec.name}
                      onChange={(e) =>
                        handleUpdateRecipientField(rec.id, 'name', e.target.value)
                      }
                      className="w-full px-2.5 py-1.5 bg-[#f4efe5]/40 border border-[#d8d0c2] text-xs"
                    />
                  </td>
                  <td className="py-2.5 px-3">
                    <input
                      type="text"
                      value={rec.role}
                      onChange={(e) =>
                        handleUpdateRecipientField(rec.id, 'role', e.target.value)
                      }
                      className="w-full px-2.5 py-1.5 bg-[#f4efe5]/40 border border-[#d8d0c2] text-xs"
                    />
                  </td>
                  <td className="py-2.5 px-3">
                    <input
                      type="email"
                      value={rec.email}
                      onChange={(e) =>
                        handleUpdateRecipientField(
                          rec.id,
                          'email',
                          e.target.value
                        )
                      }
                      className="w-full px-2.5 py-1.5 bg-[#f4efe5]/40 border border-[#d8d0c2] text-xs font-mono"
                    />
                  </td>
                  <td className="py-2.5 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleDeleteRecipient(rec.id)}
                      aria-label={`Delete ${rec.email}`}
                      className="p-1.5 border border-[#d8d0c2] text-[#656a63] hover:text-[#b47b32] hover:border-[#b47b32] cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Add Recipient Row */}
        <form
          onSubmit={handleAddRecipient}
          className="pt-3 border-t border-[#d8d0c2] grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
        >
          <div>
            <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
              New Name
            </label>
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="e.g. Sandbaai Workshop"
              className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
              Role
            </label>
            <input
              type="text"
              value={newRole}
              onChange={(e) => setNewRole(e.target.value)}
              placeholder="e.g. Dispatch & Crating"
              className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs"
            />
          </div>
          <div>
            <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63] mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={newEmail}
              onChange={(e) => setNewEmail(e.target.value)}
              placeholder="workshop@eatonsguysofdesign.co.za"
              className="w-full px-3 py-2 bg-[#f4efe5]/50 border border-[#d8d0c2] text-xs font-mono"
            />
          </div>
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-4 py-2 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Add Recipient</span>
          </button>
        </form>
      </section>

      {/* 2. FORM-TO-EMAIL ROUTING RULES */}
      <section className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-5">
        <div className="pb-3 border-b border-[#d8d0c2]">
          <h2 className="font-serif text-2xl text-[#1d211e]">
            02. Form-to-Email Routing Rules & Subject Templates
          </h2>
          <p className="text-xs text-[#656a63] mt-1">
            Supported merge tags:{' '}
            <span className="font-mono text-[#173d31]">
              {'{{order_id}}'} · {'{{customer_name}}'} · {'{{form_type}}'} ·{' '}
              {'{{total}}'}
            </span>
          </p>
        </div>

        <div className="space-y-4">
          {routingRules.map((rule) => (
            <div
              key={rule.eventKey}
              className="border border-[#d8d0c2] bg-[#f4efe5]/35 p-5 space-y-4"
            >
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                <div>
                  <h3 className="font-serif text-xl text-[#1d211e]">
                    {rule.label}
                  </h3>
                  <p className="text-xs text-[#656a63]">{rule.description}</p>
                </div>

                {/* Channel Toggles */}
                <div className="flex flex-wrap items-center gap-4 text-xs">
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rule.emailAlert}
                      onChange={(e) =>
                        updateRuleField(rule.eventKey, {
                          emailAlert: e.target.checked,
                        })
                      }
                      className="accent-[#173d31]"
                    />
                    <span>Email Alert</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rule.dashboardBadge}
                      onChange={(e) =>
                        updateRuleField(rule.eventKey, {
                          dashboardBadge: e.target.checked,
                        })
                      }
                      className="accent-[#173d31]"
                    />
                    <span>Dashboard Badge</span>
                  </label>
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={rule.whatsappSummary}
                      onChange={(e) =>
                        updateRuleField(rule.eventKey, {
                          whatsappSummary: e.target.checked,
                        })
                      }
                      className="accent-[#173d31]"
                    />
                    <span>WhatsApp Link</span>
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 pt-2 border-t border-[#d8d0c2]">
                {/* TO Recipients */}
                <div className="lg:col-span-4 space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#656a63]">
                    Primary TO Recipients
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {recipients.map((rec) => {
                      const active = rule.toRecipientIds.includes(rec.id);
                      return (
                        <button
                          key={`to-${rule.eventKey}-${rec.id}`}
                          type="button"
                          onClick={() =>
                            toggleRuleRecipient(
                              rule.eventKey,
                              'toRecipientIds',
                              rec.id
                            )
                          }
                          className={`px-2.5 py-1 text-[11px] border cursor-pointer ${
                            active
                              ? 'bg-[#173d31] text-[#fffdf8] border-[#173d31]'
                              : 'bg-white text-[#656a63] border-[#d8d0c2]'
                          }`}
                        >
                          {rec.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* CC Recipients */}
                <div className="lg:col-span-4 space-y-1.5">
                  <p className="text-[11px] uppercase tracking-[0.12em] text-[#656a63]">
                    CC Recipients
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {recipients.map((rec) => {
                      const active = rule.ccRecipientIds.includes(rec.id);
                      return (
                        <button
                          key={`cc-${rule.eventKey}-${rec.id}`}
                          type="button"
                          onClick={() =>
                            toggleRuleRecipient(
                              rule.eventKey,
                              'ccRecipientIds',
                              rec.id
                            )
                          }
                          className={`px-2.5 py-1 text-[11px] border cursor-pointer ${
                            active
                              ? 'bg-[#b47b32] text-[#fffdf8] border-[#b47b32]'
                              : 'bg-white text-[#656a63] border-[#d8d0c2]'
                          }`}
                        >
                          {rec.name}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Subject Template */}
                <div className="lg:col-span-4 space-y-1.5">
                  <label className="block text-[11px] uppercase tracking-[0.12em] text-[#656a63]">
                    Subject Line Template
                  </label>
                  <input
                    type="text"
                    value={rule.subjectTemplate}
                    onChange={(e) =>
                      updateRuleField(rule.eventKey, {
                        subjectTemplate: e.target.value,
                      })
                    }
                    className="w-full px-3 py-1.5 bg-white border border-[#d8d0c2] text-xs font-mono"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. LIVE NOTIFICATIONS & FORM SUBMISSIONS OUTBOX / LOG */}
      <section className="bg-[#fffdf8] border border-[#d8d0c2] p-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-[#d8d0c2]">
          <div>
            <h2 className="font-serif text-2xl text-[#1d211e]">
              03. Notifications & Form Submissions Log
            </h2>
            <p className="text-xs text-[#656a63]">
              Every order, estimator brief, consultation, and test alert routed
              with resolved recipients and payloads.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex border border-[#d8d0c2]">
              <button
                type="button"
                onClick={() => setLogFilter('all')}
                className={`px-3 py-1.5 text-xs cursor-pointer ${
                  logFilter === 'all'
                    ? 'bg-[#173d31] text-[#fffdf8]'
                    : 'bg-white text-[#656a63]'
                }`}
              >
                All ({notifications.length})
              </button>
              <button
                type="button"
                onClick={() => setLogFilter('unread')}
                className={`px-3 py-1.5 text-xs cursor-pointer ${
                  logFilter === 'unread'
                    ? 'bg-[#173d31] text-[#fffdf8]'
                    : 'bg-white text-[#656a63]'
                }`}
              >
                Unread ({notifications.filter((n) => !n.read).length})
              </button>
            </div>
            <button
              type="button"
              onClick={onClearReadNotifications}
              className="px-3 py-1.5 border border-[#d8d0c2] text-xs text-[#656a63] hover:text-[#1d211e] cursor-pointer"
            >
              Clear Read
            </button>
          </div>
        </div>

        {filteredLogs.length === 0 ? (
          <div className="p-8 text-center text-sm text-[#656a63]">
            No notifications in this filter. Click{' '}
            <strong>Send Test Notification</strong> above to test your routing
            rules.
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Log List */}
            <div className="lg:col-span-5 divide-y divide-[#d8d0c2] border border-[#d8d0c2] max-h-[460px] overflow-y-auto">
              {filteredLogs.map((entry) => {
                const isSelected = selectedNotif?.id === entry.id;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    onClick={() => {
                      setSelectedNotifId(entry.id);
                      if (!entry.read) {
                        onUpdateNotification({ ...entry, read: true });
                      }
                    }}
                    className={`w-full p-4 text-left transition-colors cursor-pointer block ${
                      isSelected ? 'bg-[#f4efe5]' : 'hover:bg-[#f4efe5]/50'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="uppercase tracking-[0.12em] text-[#b47b32] font-medium">
                        {entry.formTypeLabel}
                      </span>
                      <span className="font-mono text-[#656a63]">
                        {!entry.read
                          ? 'Unread'
                          : entry.resolved
                          ? 'Resolved'
                          : 'Read'}
                      </span>
                    </div>
                    <p className="font-medium text-xs text-[#1d211e] mt-1">
                      {entry.resolvedSubject}
                    </p>
                    <p className="text-[11px] text-[#656a63] mt-1 truncate">
                      TO: {entry.routedToEmails.join(', ')}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Selected Notification Inspector */}
            <div className="lg:col-span-7 border border-[#d8d0c2] bg-[#f4efe5]/35 p-6 space-y-5">
              {selectedNotif && (
                <>
                  <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#d8d0c2]">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.14em] text-[#b47b32] font-medium">
                        {selectedNotif.formTypeLabel} ·{' '}
                        {new Date(selectedNotif.createdAt).toLocaleString(
                          'en-ZA'
                        )}
                      </p>
                      <h3 className="font-serif text-2xl text-[#1d211e] mt-1">
                        {selectedNotif.resolvedSubject}
                      </h3>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        onUpdateNotification({
                          ...selectedNotif,
                          read: true,
                          resolved: !selectedNotif.resolved,
                        })
                      }
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border cursor-pointer ${
                        selectedNotif.resolved
                          ? 'bg-[#173d31] text-[#fffdf8] border-[#173d31]'
                          : 'bg-white text-[#1d211e] border-[#d8d0c2]'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        {selectedNotif.resolved ? 'Resolved' : 'Mark Resolved'}
                      </span>
                    </button>
                  </div>

                  {/* Routing Metadata */}
                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs bg-white border border-[#d8d0c2] p-4">
                    <div>
                      <dt className="text-[#656a63] uppercase tracking-[0.1em] text-[10px]">
                        Routed TO
                      </dt>
                      <dd className="font-mono text-[#173d31] mt-0.5 break-all">
                        {selectedNotif.routedToEmails.join(', ')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#656a63] uppercase tracking-[0.1em] text-[10px]">
                        Routed CC
                      </dt>
                      <dd className="font-mono text-[#1d211e] mt-0.5 break-all">
                        {selectedNotif.routedCcEmails.length > 0
                          ? selectedNotif.routedCcEmails.join(', ')
                          : 'None'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#656a63] uppercase tracking-[0.1em] text-[10px]">
                        Client Contact
                      </dt>
                      <dd className="text-[#1d211e] mt-0.5">
                        {selectedNotif.customerName}
                        {selectedNotif.customerEmail
                          ? ` · ${selectedNotif.customerEmail}`
                          : ''}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[#656a63] uppercase tracking-[0.1em] text-[10px]">
                        Phone / WhatsApp
                      </dt>
                      <dd className="font-mono text-[#1d211e] mt-0.5">
                        {selectedNotif.customerPhone || 'Not provided'}
                      </dd>
                    </div>
                  </dl>

                  {/* Payload Details */}
                  <div className="space-y-2">
                    <p className="text-xs font-medium text-[#1d211e]">
                      {selectedNotif.payloadSummary}
                    </p>
                    <dl className="divide-y divide-[#d8d0c2] border-t border-b border-[#d8d0c2] bg-white text-xs">
                      {Object.entries(selectedNotif.payloadDetails).map(
                        ([key, val]) => (
                          <div
                            key={key}
                            className="py-2 px-3 grid grid-cols-3 gap-3"
                          >
                            <dt className="text-[#656a63]">{key}</dt>
                            <dd className="col-span-2 text-[#1d211e] whitespace-pre-wrap">
                              {val}
                            </dd>
                          </div>
                        )
                      )}
                    </dl>
                  </div>

                  {/* Action Links */}
                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={buildMailtoHref(selectedNotif)}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-[#173d31] hover:bg-[#245444] text-[#fffdf8] text-xs font-medium"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      <span>Open in Email Client (mailto:)</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => handleCopyFormattedEmail(selectedNotif)}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[#d8d0c2] bg-white hover:border-[#173d31] text-xs font-medium text-[#1d211e] cursor-pointer"
                    >
                      {copiedId === selectedNotif.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#173d31]" />
                          <span>Copied Formatted Email</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#b47b32]" />
                          <span>Copy Formatted Email</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </section>
    </div>
  );
};
