import React, { useState } from "react";

// FrozenAccount.jsx
// Single-file React component (Tailwind styling) that simulates a simple "frozen account" UI
// - Shows account balance and frozen status
// - Has multi-page flow (Overview -> Details -> Support Response)
// - Simple, presentational, and easy to adapt

export default function FrozenAccount() {
  const [page, setPage] = useState(0); // 0: overview, 1: details, 2: support
  const [isFrozen, setIsFrozen] = useState(true);
  const [balance] = useState(42.5); // amount left in account
  const [reason] = useState("Suspected unusual activity");
  const [supportMessage, setSupportMessage] = useState("");

  const pages = [
    "Overview",
    "Account Details",
    "Support Response",
  ];

  function nextPage() {
    setPage((p) => Math.min(p + 1, pages.length - 1));
  }
  function prevPage() {
    setPage((p) => Math.max(p - 1, 0));
  }

  function submitSupport() {
    // Simulate a canned response from support based on the reason
    const response = `Thanks — we reviewed your account and found: ${reason}. To restore access, please verify your ID and recent transactions. Estimated resolution: 2–3 business days.`;
    setSupportMessage(response);
    setIsFrozen(false); // simulate unfreezing after support response
    setPage(2);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-6">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6">
        <header className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-semibold">Account — Flash Bank</h1>
          <div className="text-sm text-gray-600">Flow: {pages[page]}</div>
        </header>

        {/* Top card */}
        <section className="mb-6">
          <div className="rounded-xl border p-4 bg-gradient-to-r from-white to-gray-50">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs text-gray-500">Account</div>
                <div className="text-lg font-medium">Checking • **** 2345</div>
              </div>

              <div className="text-right">
                <div className="text-xs text-gray-500">Available</div>
                <div className="text-2xl font-bold">${balance.toFixed(2)}</div>
              </div>
            </div>

            {isFrozen && (
              <div className="mt-4 rounded-lg bg-red-50 border border-red-100 p-3 text-red-700">
                <strong>Account frozen:</strong> Access temporarily restricted.
                <div className="text-sm">Reason: <em>{reason}</em></div>
              </div>
            )}

            {!isFrozen && (
              <div className="mt-4 rounded-lg bg-green-50 border border-green-100 p-3 text-green-700">
                Account active — restrictions removed.
              </div>
            )}
          </div>
        </section>

        {/* Page content */}
        <main>
          {page === 0 && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Overview</h2>
              <p className="text-gray-600 mb-4">
                Your account is currently {isFrozen ? "frozen" : "active"}. The available balance shown is what you can access when the hold is released.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <button
                  className="px-4 py-2 rounded-lg border hover:shadow-sm"
                  onClick={() => setPage(1)}
                >
                  View details
                </button>

                <button
                  className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
                  onClick={() => setPage(2)}
                >
                  Contact support
                </button>
              </div>
            </div>
          )}

          {page === 1 && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Account Details</h2>
              <ul className="text-gray-700 space-y-2">
                <li><strong>Balance:</strong> ${balance.toFixed(2)}</li>
                <li><strong>Frozen status:</strong> {isFrozen ? "Frozen" : "Active"}</li>
                <li><strong>Freeze reason:</strong> {reason}</li>
                <li><strong>Last activity:</strong> Oct 21, 2025 14:33 UTC</li>
              </ul>

              <div className="mt-4 flex gap-3">
                <button className="px-4 py-2 rounded-lg border" onClick={prevPage}>Back</button>
                <button className="px-4 py-2 rounded-lg bg-indigo-600 text-white" onClick={nextPage}>Next</button>
              </div>
            </div>
          )}

          {page === 2 && (
            <div>
              <h2 className="text-lg font-semibold mb-2">Support Response</h2>

              {!supportMessage && (
                <div>
                  <p className="text-gray-600 mb-3">Write a short message to request review from support. We'll simulate an automated reply.</p>
                  <textarea
                    className="w-full border rounded p-2 mb-3"
                    rows={4}
                    placeholder="Describe what happened or request verification..."
                    onChange={(e) => setSupportMessage(e.target.value)}
                    value={supportMessage}
                  />
                  <div className="flex gap-3">
                    <button className="px-4 py-2 rounded-lg border" onClick={prevPage}>Back</button>
                    <button
                      className="px-4 py-2 rounded-lg bg-indigo-600 text-white"
                      onClick={submitSupport}
                    >Send to support</button>
                  </div>
                </div>
              )}

              {supportMessage && (
                <div>
                  <div className="rounded-lg border p-4 bg-gray-50">
                    <div className="text-sm text-gray-500">Support reply (simulated)</div>
                    <div className="mt-2 text-gray-800">{supportMessage}</div>
                  </div>

                  <div className="mt-4 flex gap-3">
                    <button className="px-4 py-2 rounded-lg border" onClick={() => { setSupportMessage(""); setPage(0); }}>Done</button>
                    <button className="px-4 py-2 rounded-lg bg-green-600 text-white" onClick={() => { setIsFrozen(false); }}>Mark as resolved</button>
                  </div>
                </div>
              )}
            </div>
          )}
        </main>

        {/* Footer navigation */}
        <footer className="mt-6 flex items-center justify-between text-sm text-gray-500">
          <div>Need help? <button className="underline">Contact support</button></div>
          <div className="flex items-center gap-2">
            <button onClick={prevPage} className="px-3 py-1 rounded border">Prev</button>
            <button onClick={nextPage} className="px-3 py-1 rounded border">Next</button>
          </div>
        </footer>
      </div>
    </div>
  );
}
