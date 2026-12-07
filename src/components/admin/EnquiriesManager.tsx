"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface EnquiryRow {
  id: string;
  referenceCode: string;
  enquiryType: string;
  fullName: string;
  companyName: string | null;
  email: string;
  phone: string;
  country: string;
  subject: string;
  message: string;
  payloadJson: string;
  status: string;
  emailDeliveryStatus: string;
  createdAt: string;
}

export function EnquiriesManager({
  initialEnquiries,
  canEdit,
}: {
  initialEnquiries: EnquiryRow[];
  canEdit: boolean;
}) {
  const router = useRouter();
  const [filterType, setFilterType] = useState("ALL");
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  const filtered =
    filterType === "ALL"
      ? initialEnquiries
      : initialEnquiries.filter((e) => e.enquiryType === filterType);

  async function updateStatus(id: string, status: string) {
    setUpdatingId(id);
    try {
      const resp = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      if (resp.ok) {
        router.refresh();
      }
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-2">
        {[
          "ALL",
          "AUTOMOBILE",
          "CONSULTANCY",
          "SOLAR",
          "IMPORT_EXPORT",
          "GENERAL",
        ].map((type) => (
          <button
            key={type}
            type="button"
            onClick={() => setFilterType(type)}
            className={`rounded-sm border px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider ${
              filterType === type
                ? "border-gold-500 bg-navy-950 text-white"
                : "border-navy-900/15 bg-white text-navy-900"
            }`}
          >
            {type.replace("_", " ")}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-sm border border-navy-900/12 bg-white p-10 text-center text-sm text-slate-600">
          No enquiries recorded under this filter yet.
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((enq) => {
            let specs: Record<string, string> = {};
            try {
              specs = JSON.parse(enq.payloadJson);
            } catch {
              specs = {};
            }

            return (
              <div
                key={enq.id}
                className="rounded-sm border border-navy-900/15 bg-white p-6 shadow-sm space-y-4"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start border-b border-ivory-200 pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-navy-950 bg-ivory-100 px-2.5 py-1 rounded-sm">
                        {enq.referenceCode}
                      </span>
                      <span className="rounded-sm bg-navy-950 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-gold-300">
                        {enq.enquiryType}
                      </span>
                      <span className="text-xs text-slate-500">
                        {new Date(enq.createdAt).toLocaleString()}
                      </span>
                    </div>
                    <h2 className="mt-2 font-serif text-xl font-bold text-navy-950">
                      {enq.subject}
                    </h2>
                    <p className="text-xs text-slate-600">
                      <strong>{enq.fullName}</strong>
                      {enq.companyName ? ` (${enq.companyName})` : ""} •{" "}
                      {enq.email} • {enq.phone} • {enq.country}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <label
                      htmlFor={`status-${enq.id}`}
                      className="text-xs font-semibold text-slate-500"
                    >
                      Status:
                    </label>
                    <select
                      id={`status-${enq.id}`}
                      disabled={!canEdit || updatingId === enq.id}
                      value={enq.status}
                      onChange={(e) => updateStatus(enq.id, e.target.value)}
                      className="rounded-sm border border-slate-300 bg-white px-3 py-1.5 text-xs font-semibold text-navy-950"
                    >
                      <option value="NEW">NEW</option>
                      <option value="IN_REVIEW">IN REVIEW</option>
                      <option value="QUALIFIED">QUALIFIED</option>
                      <option value="ARCHIVED">ARCHIVED</option>
                    </select>
                  </div>
                </div>

                {Object.keys(specs).length > 0 && (
                  <div className="grid grid-cols-1 gap-2 rounded-sm bg-ivory-50 p-4 text-xs sm:grid-cols-2 lg:grid-cols-3">
                    {Object.entries(specs).map(([k, v]) =>
                      v ? (
                        <div key={k}>
                          <span className="font-semibold uppercase text-gold-700">
                            {k}:{" "}
                          </span>
                          <span className="text-navy-950">{v}</span>
                        </div>
                      ) : null
                    )}
                  </div>
                )}

                <p className="text-sm leading-relaxed text-slate-700 whitespace-pre-line">
                  {enq.message}
                </p>

                <p className="text-[11px] text-slate-400">
                  Email Notification Transport Status:{" "}
                  <strong>{enq.emailDeliveryStatus}</strong>
                </p>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
