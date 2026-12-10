"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Plus } from "lucide-react";
import { RichTextField } from "@/components/admin/RichTextField";
import { FormattedText } from "@/components/ui/FormattedText";

interface LeadRow {
  id: string;
  contactName: string;
  organization: string | null;
  email: string;
  phone: string;
  country: string;
  divisionSlug: string;
  stage: string;
  priority: string;
  notes: string;
  updatedAt: string;
}

export function LeadsManager({
  initialLeads,
  canEdit,
}: {
  initialLeads: LeadRow[];
  canEdit: boolean;
}) {
  const router = useRouter();
  const [showNewForm, setShowNewForm] = useState(false);
  const [contactName, setContactName] = useState("");
  const [organization, setOrganization] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("Nigeria");
  const [divisionSlug, setDivisionSlug] = useState("automobile");
  const [priority, setPriority] = useState("HIGH");
  const [notes, setNotes] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleCreateLead(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const resp = await fetch("/api/admin/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactName,
          organization,
          email,
          phone,
          country,
          divisionSlug,
          priority,
          notes,
        }),
      });
      if (resp.ok) {
        setShowNewForm(false);
        setContactName("");
        setOrganization("");
        setEmail("");
        setPhone("");
        setNotes("");
        router.refresh();
      }
    } finally {
      setSaving(false);
    }
  }

  async function handleUpdateLead(
    id: string,
    payload: { stage?: string; priority?: string; notes?: string }
  ) {
    await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...payload }),
    });
    router.refresh();
  }

  return (
    <div className="space-y-6">
      {canEdit && (
        <div>
          <button
            type="button"
            onClick={() => setShowNewForm((prev) => !prev)}
            className="inline-flex items-center gap-2 rounded-sm bg-navy-950 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
          >
            <Plus className="h-4 w-4 text-gold-400" />
            <span>{showNewForm ? "Cancel" : "Register New Customer Lead"}</span>
          </button>
        </div>
      )}

      {showNewForm && (
        <form
          onSubmit={handleCreateLead}
          className="rounded-sm border border-gold-500/40 bg-white p-6 shadow-md space-y-4"
        >
          <h2 className="font-serif text-xl font-bold text-navy-950">
            New Customer Lead
          </h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <input
              type="text"
              required
              placeholder="Contact Full Name *"
              value={contactName}
              onChange={(e) => setContactName(e.target.value)}
              className="rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="text"
              placeholder="Company / Organization"
              value={organization}
              onChange={(e) => setOrganization(e.target.value)}
              className="rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="email"
              required
              placeholder="Email Address *"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
            <input
              type="tel"
              required
              placeholder="Phone / WhatsApp *"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="rounded-sm border border-slate-300 px-3 py-2 text-sm"
            />
            <select
              value={divisionSlug}
              onChange={(e) => setDivisionSlug(e.target.value)}
              className="rounded-sm border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="automobile">Automobile Services</option>
              <option value="consultancy">Consultancy Services</option>
              <option value="solar-energy">Solar Energy Solutions</option>
              <option value="import-export">Import & Export</option>
              <option value="general">General Corporate</option>
            </select>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="rounded-sm border border-slate-300 px-3 py-2 text-sm"
            >
              <option value="HIGH">HIGH Priority</option>
              <option value="MEDIUM">MEDIUM Priority</option>
              <option value="LOW">LOW Priority</option>
            </select>
          </div>
          <RichTextField
            label="Commercial Context & Follow-Up Notes"
            rows={2}
            placeholder="Commercial context, pricing notes, & follow-up reminders..."
            value={notes}
            onChange={setNotes}
            allowBlocks={false}
          />
          <button
            type="submit"
            disabled={saving}
            className="rounded-sm bg-gold-500 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-navy-950"
          >
            {saving ? "Saving..." : "Save Lead"}
          </button>
        </form>
      )}

      {initialLeads.length === 0 ? (
        <div className="rounded-sm border border-navy-900/12 bg-white p-10 text-center text-sm text-slate-600">
          No customer leads in pipeline yet. Submitted enquiries automatically
          populate this CRM pipeline.
        </div>
      ) : (
        <div className="overflow-x-auto rounded-sm border border-navy-900/15 bg-white shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-ivory-200 bg-ivory-50 text-navy-900 uppercase">
              <tr>
                <th className="p-4">Client / Organization</th>
                <th className="p-4">Division</th>
                <th className="p-4">Pipeline Stage</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-ivory-100">
              {initialLeads.map((lead) => (
                <tr key={lead.id} className="align-top">
                  <td className="p-4">
                    <p className="font-semibold text-navy-950 text-sm">
                      {lead.contactName}
                    </p>
                    {lead.organization && (
                      <p className="text-slate-600">{lead.organization}</p>
                    )}
                    <p className="text-slate-500 mt-1">
                      {lead.email} • {lead.phone}
                    </p>
                  </td>
                  <td className="p-4 uppercase font-semibold text-gold-700">
                    {lead.divisionSlug}
                  </td>
                  <td className="p-4">
                    <select
                      disabled={!canEdit}
                      value={lead.stage}
                      onChange={(e) =>
                        handleUpdateLead(lead.id, { stage: e.target.value })
                      }
                      className="rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-950"
                    >
                      <option value="NEW_LEAD">NEW LEAD</option>
                      <option value="CONTACTED">CONTACTED</option>
                      <option value="PROPOSAL_SENT">PROPOSAL SENT</option>
                      <option value="NEGOTIATION">NEGOTIATION</option>
                      <option value="WON">WON</option>
                      <option value="LOST">LOST</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <select
                      disabled={!canEdit}
                      value={lead.priority}
                      onChange={(e) =>
                        handleUpdateLead(lead.id, { priority: e.target.value })
                      }
                      className="rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-950"
                    >
                      <option value="HIGH">HIGH</option>
                      <option value="MEDIUM">MEDIUM</option>
                      <option value="LOW">LOW</option>
                    </select>
                  </td>
                  <td className="p-4 min-w-[240px]">
                    <div className="text-slate-700">
                      <FormattedText content={lead.notes} mode="inline" />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
