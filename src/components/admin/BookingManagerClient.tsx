"use client";

import { useActionState, useMemo, useState, useTransition } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Plus,
  RotateCcw,
  Search,
  TicketCheck,
  ShieldAlert,
} from "lucide-react";
import {
  confirmBookingPaymentAction,
  createManualBookingAction,
  issuePhysicalTicketAtGateAction,
  processBookingRefundAction,
  type ActionState,
} from "@/app/actions/admin";
import type { TicketBookingRecord, TicketTierRecord } from "@/db/schema";
import { formatLkr } from "@/lib/utils";

const initialState: ActionState = { ok: false, message: "" };

export function BookingManagerClient({
  bookings,
  tiers,
}: {
  bookings: TicketBookingRecord[];
  tiers: TicketTierRecord[];
}) {
  const [state, formAction, isPending] = useActionState(
    createManualBookingAction,
    initialState
  );
  const [mutating, startTransition] = useTransition();
  const [search, setSearch] = useState("");
  const [actionFeedback, setActionFeedback] = useState<ActionState | null>(
    null
  );
  const [serialInputs, setSerialInputs] = useState<Record<string, string>>({});

  const tierMap = useMemo(
    () => new Map(tiers.map((t) => [t.id, t])),
    [tiers]
  );

  const filteredBookings = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.bookingCode.toLowerCase().includes(q) ||
        b.buyerName.toLowerCase().includes(q) ||
        b.buyerPhone.toLowerCase().includes(q) ||
        (b.buyerNic ?? "").toLowerCase().includes(q) ||
        (b.physicalTicketSerial ?? "").toLowerCase().includes(q)
    );
  }, [bookings, search]);

  function handleIssueAtGate(booking: TicketBookingRecord) {
    const serial = (serialInputs[booking.id] ?? "").trim();
    if (!serial) {
      setActionFeedback({
        ok: false,
        message:
          "Enter the Physical Ticket Serial Number torn from the ticket book first.",
      });
      return;
    }
    startTransition(async () => {
      const res = await issuePhysicalTicketAtGateAction(booking.id, serial);
      setActionFeedback(res);
    });
  }

  function handleRefund(booking: TicketBookingRecord) {
    const reason = prompt(
      `Refund reason for ${booking.bookingCode} (Paid: ${formatLkr(booking.totalAmountLkr)}):`
    );
    if (!reason || !reason.trim()) return;

    const amountStr = prompt(
      `Enter refund amount in LKR (max ${booking.totalAmountLkr}):`,
      String(booking.totalAmountLkr)
    );
    if (amountStr === null) return;
    const amount = Number.parseInt(amountStr, 10);
    if (Number.isNaN(amount) || amount < 0 || amount > booking.totalAmountLkr) {
      setActionFeedback({
        ok: false,
        message: "Invalid refund amount entered.",
      });
      return;
    }

    startTransition(async () => {
      const res = await processBookingRefundAction(
        booking.id,
        amount,
        reason.trim()
      );
      setActionFeedback(res);
    });
  }

  return (
    <div className="space-y-8">
      {/* Record Manual / Pre-Payment Booking */}
      <form
        action={formAction}
        className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-6"
      >
        <div>
          <h2 className="text-base font-semibold text-white">
            Record Booking (WhatsApp / Bank Transfer / Pre-Sale)
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Reserves tickets atomically from the Online Book quota and generates
            a secure random Booking Code (e.g.{" "}
            <code className="text-[#f0cf90]">AM-XXXX-XXXX</code>) for gate
            physical ticket handover.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Ticket Category *
            </label>
            <select
              name="ticketTierId"
              required
              defaultValue={tiers[0]?.id ?? ""}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            >
              {tiers.length === 0 ? (
                <option value="">Create a ticket tier first</option>
              ) : (
                tiers.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} ({formatLkr(t.priceLkr)} · Online Left:{" "}
                    {Math.max(0, t.onlineQuota - t.onlineSold)})
                  </option>
                ))
              )}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Quantity *
            </label>
            <input
              type="number"
              name="quantity"
              required
              min={1}
              max={20}
              defaultValue={1}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Sales Channel
            </label>
            <select
              name="salesChannel"
              defaultValue="online"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            >
              <option value="online">Online (Uses Online Book Quota)</option>
              <option value="physical_outlet">Physical Outlet</option>
              <option value="at_gate">At Gate</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Buyer Full Name *
            </label>
            <input
              name="buyerName"
              required
              placeholder="Kasun Perera"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Buyer Phone (WhatsApp) *
            </label>
            <input
              name="buyerPhone"
              required
              placeholder="+94 77 123 4567"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Buyer NIC / ID (For Gate Verification)
            </label>
            <input
              name="buyerNic"
              placeholder="200012345678"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Buyer Email (Optional)
            </label>
            <input
              type="email"
              name="buyerEmail"
              placeholder="buyer@email.com"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Payment Method &amp; Status
            </label>
            <div className="grid grid-cols-2 gap-2">
              <select
                name="paymentMethod"
                defaultValue="bank_transfer"
                className="rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-white"
              >
                <option value="bank_transfer">Bank Transfer</option>
                <option value="payhere">PayHere</option>
                <option value="cash_outlet">Cash Outlet</option>
                <option value="cash_gate">Cash Gate</option>
              </select>
              <select
                name="paymentStatus"
                defaultValue="paid"
                className="rounded-xl border border-slate-700 bg-slate-950 px-2.5 py-2 text-xs text-white"
              >
                <option value="paid">Paid</option>
                <option value="pending">Pending</option>
              </select>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Bank Slip / Payment Ref
            </label>
            <input
              name="paymentReference"
              placeholder="BOC-REF-99213"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>

        {state.message && (
          <p
            className={`flex items-center gap-2 text-xs ${
              state.ok ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {state.ok ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <AlertCircle className="h-4 w-4" />
            )}
            {state.message}
          </p>
        )}

        <button
          type="submit"
          disabled={isPending || tiers.length === 0}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d9a756] px-5 py-2.5 text-xs font-semibold text-[#08070b] transition hover:brightness-110 disabled:opacity-60"
        >
          <Plus className="h-4 w-4" />
          {isPending ? "Creating Booking..." : "Create Booking & Reserve Quota"}
        </button>
      </form>

      {/* Gate Counter Lookup & Redemption List */}
      <div className="space-y-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <h2 className="text-base font-semibold text-white">
            Gate Counter Handover &amp; Refund Manager ({filteredBookings.length})
          </h2>

          <div className="relative w-full sm:w-80">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Booking Code, NIC, Phone, Serial..."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 py-2 pr-3.5 pl-10 text-xs text-white placeholder:text-slate-500 focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>

        {actionFeedback && (
          <div
            className={`flex items-center gap-2 rounded-xl border p-3 text-xs ${
              actionFeedback.ok
                ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-300"
                : "border-rose-500/30 bg-rose-500/10 text-rose-300"
            }`}
          >
            {actionFeedback.ok ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <ShieldAlert className="h-4 w-4 shrink-0" />
            )}
            {actionFeedback.message}
          </div>
        )}

        {filteredBookings.length === 0 ? (
          <p className="rounded-2xl border border-slate-800 bg-[#0e1119] p-6 text-sm text-slate-400">
            No matching bookings found.
          </p>
        ) : (
          filteredBookings.map((booking) => {
            const tier = tierMap.get(booking.ticketTierId);
            const canIssueAtGate =
              booking.paymentStatus === "paid" &&
              booking.redemptionStatus === "not_redeemed";
            const canRefund =
              (booking.paymentStatus === "paid" ||
                booking.paymentStatus === "refund_requested") &&
              booking.redemptionStatus === "not_redeemed";

            return (
              <div
                key={booking.id}
                className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-5"
              >
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono text-sm font-bold text-[#f0cf90] ring-1 ring-[#d9a756]/30">
                        {booking.bookingCode}
                      </span>
                      <span className="text-sm font-semibold text-white">
                        {booking.quantity}x {tier?.name ?? "Ticket"}
                      </span>
                      <span className="text-xs font-semibold text-slate-300">
                        ({formatLkr(booking.totalAmountLkr)})
                      </span>
                    </div>

                    <p className="mt-2 text-xs text-slate-300">
                      Buyer: <strong>{booking.buyerName}</strong> ·{" "}
                      {booking.buyerPhone}
                      {booking.buyerNic ? ` · NIC: ${booking.buyerNic}` : ""}
                    </p>
                    <p className="mt-0.5 text-[11px] text-slate-400">
                      Channel: {booking.salesChannel.replace("_", " ")} ·
                      Method: {booking.paymentMethod.replace("_", " ")}
                      {booking.paymentReference
                        ? ` · Ref: ${booking.paymentReference}`
                        : ""}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 text-[11px] font-semibold uppercase">
                    <span
                      className={`rounded-full px-3 py-1 ${
                        booking.paymentStatus === "paid"
                          ? "bg-emerald-500/15 text-emerald-300"
                          : booking.paymentStatus === "refunded"
                            ? "bg-rose-500/15 text-rose-300"
                            : "bg-amber-500/15 text-amber-300"
                      }`}
                    >
                      Payment: {booking.paymentStatus.replace("_", " ")}
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 ${
                        booking.redemptionStatus === "physical_issued" ||
                        booking.redemptionStatus === "checked_in"
                          ? "bg-sky-500/15 text-sky-300"
                          : booking.redemptionStatus === "voided"
                            ? "bg-rose-500/15 text-rose-300"
                            : "bg-slate-800 text-slate-300"
                      }`}
                    >
                      Gate: {booking.redemptionStatus.replace("_", " ")}
                    </span>
                  </div>
                </div>

                {/* Issued Serial or Refund Info */}
                {booking.physicalTicketSerial && (
                  <div className="rounded-xl border border-sky-500/25 bg-sky-500/10 px-3.5 py-2 text-xs text-sky-200">
                    Physical Ticket Torn &amp; Issued:{" "}
                    <strong className="font-mono">
                      {booking.physicalTicketSerial}
                    </strong>{" "}
                    {booking.redeemedAt
                      ? `on ${new Intl.DateTimeFormat("en-LK", {
                          dateStyle: "medium",
                          timeStyle: "short",
                        }).format(new Date(booking.redeemedAt))}`
                      : ""}
                  </div>
                )}

                {booking.paymentStatus === "refunded" && (
                  <div className="rounded-xl border border-rose-500/25 bg-rose-500/10 px-3.5 py-2 text-xs text-rose-200">
                    Refunded {formatLkr(booking.refundAmountLkr ?? 0)} — Reason:{" "}
                    {booking.refundReason} (Booking code permanently VOIDED for
                    gate entry)
                  </div>
                )}

                {/* Action Bar */}
                <div className="flex flex-wrap items-center gap-3 border-t border-slate-800/80 pt-3">
                  {booking.paymentStatus === "pending" && (
                    <button
                      type="button"
                      disabled={mutating}
                      onClick={() => {
                        startTransition(async () => {
                          const res = await confirmBookingPaymentAction(
                            booking.id
                          );
                          setActionFeedback(res);
                        });
                      }}
                      className="rounded-xl border border-emerald-500/40 bg-emerald-500/15 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25"
                    >
                      Confirm Payment Received
                    </button>
                  )}

                  {canIssueAtGate && (
                    <div className="flex flex-1 flex-wrap items-center gap-2">
                      <input
                        value={serialInputs[booking.id] ?? ""}
                        onChange={(e) =>
                          setSerialInputs((prev) => ({
                            ...prev,
                            [booking.id]: e.target.value,
                          }))
                        }
                        placeholder="Physical Ticket Serial (e.g. VIP-0042)"
                        className="min-w-[220px] flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 font-mono text-xs text-white placeholder:text-slate-500 focus:border-[#d9a756] focus:outline-none"
                      />
                      <button
                        type="button"
                        disabled={mutating}
                        onClick={() => handleIssueAtGate(booking)}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-sky-500/20 px-3.5 py-1.5 text-xs font-semibold text-sky-200 ring-1 ring-sky-500/40 hover:bg-sky-500/30"
                      >
                        <TicketCheck className="h-3.5 w-3.5" />
                        Issue Physical Ticket at Gate
                      </button>
                    </div>
                  )}

                  {canRefund && (
                    <button
                      type="button"
                      disabled={mutating}
                      onClick={() => handleRefund(booking)}
                      className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-1.5 text-xs font-semibold text-rose-300 hover:bg-rose-500/20"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Process Refund &amp; Void
                    </button>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
