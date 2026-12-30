import type { Metadata } from "next";
import {
  formatLeadWhen,
  leadBusinessType,
  leadMessage,
  leadMissedCalls,
  leadServices,
  listAuditLeads,
} from "@/lib/leads";
import { hasLeadsSession, inboxPasswordConfigured } from "@/lib/leads-auth";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Quote requests — AshtonInc",
  robots: { index: false, follow: false },
};

function errorMessage(code: string | undefined): string | null {
  if (code === "invalid") return "That password did not match. Try again.";
  if (code === "rate") return "Too many attempts. Wait a few minutes and try again.";
  return null;
}

export default async function LeadsPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;
  const configured = inboxPasswordConfigured();
  const authenticated = configured && (await hasLeadsSession());

  if (!configured) {
    return (
      <main className="leads-page">
        <p className="eyebrow">Private inbox</p>
        <h1>Inbox locked</h1>
        <p className="lede">
          Audit requests stay private until the owner password is configured. No visitor details are
          shown on this page.
        </p>
      </main>
    );
  }

  if (!authenticated) {
    const message = errorMessage(params.error);
    return (
      <main className="leads-page leads-login">
        <p className="eyebrow">Private inbox</p>
        <h1>Sign in to view quote requests</h1>
        <p className="lede">This inbox is for AshtonInc only. Enter the owner password to continue.</p>
        <form className="leads-login-card" method="post" action="/api/leads/login">
          <label>
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              required
              maxLength={200}
            />
          </label>
          {message ? (
            <p className="form-error" role="alert">
              {message}
            </p>
          ) : null}
          <button className="btn btn-primary" type="submit">
            Unlock inbox
          </button>
        </form>
      </main>
    );
  }

  const leads = await listAuditLeads();

  return (
    <main className="leads-page">
      <div className="leads-toolbar">
        <div>
          <p className="eyebrow">Private inbox</p>
          <h1>Quote requests</h1>
          <p className="lede">Submitted from the public AshtonInc quote form.</p>
        </div>
        <form method="post" action="/api/leads/logout">
          <button className="btn btn-secondary" type="submit">
            Sign Out
          </button>
        </form>
      </div>
      {leads.length === 0 ? (
        <p className="empty">No quote requests yet.</p>
      ) : (
        <>
          <ul className="leads-cards">
            {leads.map((lead) => (
              <li key={lead.id} className="lead-card">
                <p className="lead-when">{formatLeadWhen(lead.created_at)}</p>
                <h2>{lead.name}</h2>
                <dl>
                  <div>
                    <dt>Company</dt>
                    <dd>{lead.company}</dd>
                  </div>
                  <div>
                    <dt>Business type</dt>
                    <dd>{leadBusinessType(lead)}</dd>
                  </div>
                  <div>
                    <dt>Services</dt>
                    <dd>{leadServices(lead)}</dd>
                  </div>
                  <div>
                    <dt>Phone or email</dt>
                    <dd>{lead.contact}</dd>
                  </div>
                  <div>
                    <dt>Missed calls / mo</dt>
                    <dd>{leadMissedCalls(lead)}</dd>
                  </div>
                  <div>
                    <dt>Message</dt>
                    <dd>{leadMessage(lead)}</dd>
                  </div>
                </dl>
              </li>
            ))}
          </ul>
          <div className="leads-table-wrap">
            <table className="leads-table">
              <thead>
                <tr>
                  <th>When</th>
                  <th>Name</th>
                  <th>Company</th>
                  <th>Business type</th>
                  <th>Services</th>
                  <th>Phone or email</th>
                  <th>Missed calls / mo</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {leads.map((lead) => (
                  <tr key={lead.id}>
                    <td>{formatLeadWhen(lead.created_at)}</td>
                    <td>{lead.name}</td>
                    <td>{lead.company}</td>
                    <td>{leadBusinessType(lead)}</td>
                    <td>{leadServices(lead)}</td>
                    <td>{lead.contact}</td>
                    <td>{leadMissedCalls(lead)}</td>
                    <td>{leadMessage(lead)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </main>
  );
}
