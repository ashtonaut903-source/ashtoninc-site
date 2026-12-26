import { notFound } from "next/navigation";
import { sql } from "@/lib/db";

export const dynamic = "force-dynamic";

type LeadRow = {
  id: string;
  name: string;
  company: string;
  trade: string;
  contact: string;
  monthly_missed_calls: number;
  created_at: string | Date;
};

function formatWhen(value: string | Date): string {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(date);
}

export default async function LeadsPage() {
  const published = (process.env.CURSOR_APP_ID?.trim() ?? "") !== "";
  if (published) notFound();

  const leads = await sql<LeadRow>(
    `select id, name, company, trade, contact, monthly_missed_calls, created_at
     from audit_leads
     order by created_at desc
     limit 200`,
  );

  return (
    <main className="leads-page">
      <p className="eyebrow">Local preview only</p>
      <h1>Audit requests</h1>
      <p className="lede">
        This inbox is available on the local preview so AshtonInc can review submissions. The
        published public site keeps the form confirmation and does not list visitor details.
      </p>
      {leads.length === 0 ? (
        <p className="empty">No audit requests yet.</p>
      ) : (
        <div className="leads-table-wrap">
          <table className="leads-table">
            <thead>
              <tr>
                <th>When</th>
                <th>Name</th>
                <th>Company</th>
                <th>Trade</th>
                <th>Contact</th>
                <th>Missed calls / mo</th>
              </tr>
            </thead>
            <tbody>
              {leads.map((lead) => (
                <tr key={lead.id}>
                  <td>{formatWhen(lead.created_at)}</td>
                  <td>{lead.name}</td>
                  <td>{lead.company}</td>
                  <td>{lead.trade}</td>
                  <td>{lead.contact}</td>
                  <td>{lead.monthly_missed_calls}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
}
