"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { UserPlus } from "lucide-react";

interface UserRow {
  id: string;
  email: string;
  fullName: string;
  role: string;
  isActive: boolean;
  createdAt: string;
}

export function UsersAuditManager({
  usersList,
  currentAdminId,
}: {
  usersList: UserRow[];
  currentAdminId: string;
}) {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("CONTENT_EDITOR");
  const [error, setError] = useState<string | null>(null);
  const [creating, setCreating] = useState(false);

  async function handleCreateUser(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setCreating(true);
    try {
      const resp = await fetch("/api/admin/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName, email, password, role }),
      });
      const data = await resp.json();
      if (!resp.ok) {
        setError(data.error || "Unable to create staff account.");
        return;
      }
      setFullName("");
      setEmail("");
      setPassword("");
      router.refresh();
    } finally {
      setCreating(false);
    }
  }

  async function updateUser(
    id: string,
    payload: { role?: string; isActive?: boolean }
  ) {
    const resp = await fetch("/api/admin/users", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, ...payload }),
    });
    if (resp.ok) {
      router.refresh();
    }
  }

  return (
    <div className="space-y-8">
      {/* Create Staff Form */}
      <form
        onSubmit={handleCreateUser}
        className="rounded-sm border border-navy-900/15 bg-white p-6 shadow-sm space-y-4"
      >
        <div className="flex items-center gap-2">
          <UserPlus className="h-5 w-5 text-gold-600" />
          <h2 className="font-serif text-xl font-bold text-navy-950">
            Provision Staff Administrator Account (RBAC)
          </h2>
        </div>

        {error && (
          <div className="rounded-sm border border-red-300 bg-red-50 p-3 text-xs text-red-800">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-4">
          <input
            type="text"
            required
            placeholder="Full Name *"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="rounded-sm border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="email"
            required
            placeholder="Corporate Email *"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="rounded-sm border border-slate-300 px-3 py-2 text-sm"
          />
          <input
            type="password"
            required
            minLength={10}
            placeholder="Password (min 10 chars) *"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="rounded-sm border border-slate-300 px-3 py-2 text-sm"
          />
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className="rounded-sm border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="CONTENT_EDITOR">CONTENT_EDITOR</option>
            <option value="SALES_MANAGER">SALES_MANAGER</option>
            <option value="ANALYST">ANALYST</option>
            <option value="SUPER_ADMIN">SUPER_ADMIN</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={creating}
          className="rounded-sm bg-navy-950 px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white hover:bg-navy-800"
        >
          {creating ? "Provisioning..." : "Create Staff Account"}
        </button>
      </form>

      {/* Existing Users Table */}
      <div className="overflow-x-auto rounded-sm border border-navy-900/15 bg-white shadow-sm">
        <table className="w-full text-left text-xs">
          <thead className="border-b border-ivory-200 bg-ivory-50 text-navy-900 uppercase">
            <tr>
              <th className="p-4">Administrator</th>
              <th className="p-4">Assigned Role</th>
              <th className="p-4">Account Status</th>
              <th className="p-4">Created</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-ivory-100">
            {usersList.map((u) => {
              const isSelf = u.id === currentAdminId;
              return (
                <tr key={u.id}>
                  <td className="p-4">
                    <p className="font-semibold text-navy-950 text-sm">
                      {u.fullName} {isSelf && "(You)"}
                    </p>
                    <p className="text-slate-500">{u.email}</p>
                  </td>
                  <td className="p-4">
                    <select
                      disabled={isSelf}
                      value={u.role}
                      onChange={(e) =>
                        updateUser(u.id, { role: e.target.value })
                      }
                      className="rounded-sm border border-slate-300 bg-white px-2.5 py-1.5 font-semibold text-navy-950"
                    >
                      <option value="SUPER_ADMIN">SUPER_ADMIN</option>
                      <option value="SALES_MANAGER">SALES_MANAGER</option>
                      <option value="CONTENT_EDITOR">CONTENT_EDITOR</option>
                      <option value="ANALYST">ANALYST</option>
                    </select>
                  </td>
                  <td className="p-4">
                    <button
                      type="button"
                      disabled={isSelf}
                      onClick={() =>
                        updateUser(u.id, { isActive: !u.isActive })
                      }
                      className={`rounded-sm px-3 py-1 font-semibold uppercase ${
                        u.isActive
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-red-100 text-red-800"
                      } disabled:opacity-60`}
                    >
                      {u.isActive ? "Active" : "Suspended"}
                    </button>
                  </td>
                  <td className="p-4 font-mono text-slate-500">
                    {new Date(u.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
