"use client";

import { useActionState, useTransition } from "react";
import { Plus, Trash2, CheckCircle2, AlertCircle, BookOpen } from "lucide-react";
import {
  createTicketTierAction,
  deleteTicketTierAction,
  updateTicketStatusAction,
  type ActionState,
} from "@/app/actions/admin";
import type { EventRecord, TicketTierRecord } from "@/db/schema";
import { formatLkr } from "@/lib/utils";

const initialState: ActionState = { ok: false, message: "" };

const REFUND_LABELS: Record<string, string> = {
  event_cancel_only: "Refundable only if event is cancelled/postponed",
  partial_before_cutoff: "Partial refund allowed before cutoff date",
  non_refundable: "Strictly Non-Refundable",
};

export function TicketManagerClient({
  tickets,
  events,
}: {
  tickets: TicketTierRecord[];
  events: EventRecord[];
}) {
  const [state, formAction, isPending] = useActionState(
    createTicketTierAction,
    initialState
  );
  const [mutating, startTransition] = useTransition();

  return (
    <div className="space-y-8">
      <form
        action={formAction}
        className="space-y-5 rounded-2xl border border-slate-800 bg-[#0e1119] p-6"
      >
        <div>
          <h2 className="text-base font-semibold text-white">
            Add Ticket Category &amp; Split Inventory Quota
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Configure Online Ticket Book allocation separately from Physical
            Outlets and At-Gate stock so online sales never oversell your
            printed books.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Tier Name *
            </label>
            <input
              name="name"
              required
              placeholder="Couple Pass / VIP Seated"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Category *
            </label>
            <select
              name="category"
              defaultValue="general"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            >
              <option value="general">General</option>
              <option value="couple">Couple (2 Guests)</option>
              <option value="vip">VIP</option>
              <option value="vvip">VVIP / Lounge</option>
              <option value="group">Group / Table</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Admits (People per Ticket) *
            </label>
            <input
              type="number"
              name="admitsCount"
              required
              min={1}
              max={20}
              defaultValue={1}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Online / Pre-sale Price (LKR) *
            </label>
            <input
              type="number"
              name="priceLkr"
              required
              min={0}
              step={100}
              placeholder="6500"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              At-Gate Price (LKR, Optional)
            </label>
            <input
              type="number"
              name="atGatePriceLkr"
              min={0}
              step={100}
              placeholder="7500"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Availability Status
            </label>
            <select
              name="status"
              defaultValue="coming_soon"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            >
              <option value="coming_soon">Coming Soon</option>
              <option value="available">Available</option>
              <option value="limited">Limited Seats</option>
              <option value="sold_out">Sold Out</option>
            </select>
          </div>
        </div>

        {/* Split Inventory Quotas */}
        <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-4">
          <p className="mb-3 text-xs font-semibold tracking-wider text-[#f0cf90] uppercase">
            Ticket Book Allocation (Online vs Physical Outlets vs At-Gate)
          </p>
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Online Book Quota
              </label>
              <input
                type="number"
                name="onlineQuota"
                min={0}
                defaultValue={100}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Physical Outlets / Shops Quota
              </label>
              <input
                type="number"
                name="physicalOutletQuota"
                min={0}
                defaultValue={100}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                At-Gate Reserved Quota
              </label>
              <input
                type="number"
                name="atGateQuota"
                min={0}
                defaultValue={50}
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Dedicated Online Ticket Book / Serial Range (Internal Reference)
              </label>
              <input
                name="onlineBookRange"
                placeholder="Books #01-02 (GEN-0001 to GEN-0200)"
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs font-medium text-slate-300">
                Physical Outlets / Shops Info (Public)
              </label>
              <input
                name="physicalOutletsInfo"
                placeholder="Authorized ticket outlets & At-Gate counter"
                className="w-full rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-3 flex flex-wrap gap-6 text-xs text-slate-300">
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="availableOnline"
                defaultChecked
                className="h-4 w-4 accent-[#d9a756]"
              />
              Sold Online
            </label>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                name="availableAtGate"
                defaultChecked
                className="h-4 w-4 accent-[#d9a756]"
              />
              Sold At Gate
            </label>
          </div>
        </div>

        {/* Gate Handover & Refund Policy */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Linked Event (Optional)
            </label>
            <select
              name="eventId"
              defaultValue=""
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            >
              <option value="">General Concert</option>
              {events.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Refund Policy
            </label>
            <select
              name="refundPolicy"
              defaultValue="event_cancel_only"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            >
              <option value="event_cancel_only">
                Refundable only if event cancelled/postponed (Recommended)
              </option>
              <option value="partial_before_cutoff">
                Partial refund allowed before cutoff date
              </option>
              <option value="non_refundable">Strictly Non-Refundable</option>
            </select>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              At-Gate Physical Ticket Collection Note
            </label>
            <input
              name="gateRedemptionNote"
              defaultValue="Present your Booking Code & NIC at the Online Counter at the gate to collect your physical ticket."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Refund Policy Details (Shown to Buyers)
            </label>
            <input
              name="refundPolicyNote"
              defaultValue="Tickets are non-refundable unless the concert is cancelled or rescheduled by the organizers."
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Short Description
            </label>
            <input
              name="description"
              placeholder="Reserved front-zone seating with great stage view"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Display Order
            </label>
            <input
              type="number"
              name="displayOrder"
              defaultValue={0}
              min={0}
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Perks (One per line)
          </label>
          <textarea
            name="perksText"
            rows={3}
            placeholder={"Admits 2 Guests\nExpress Gate Entrance\nReserved Couple Zone"}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Booking Note
          </label>
          <input
            name="bookingNote"
            defaultValue="Online payment integration launching soon"
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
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
          disabled={isPending}
          className="inline-flex items-center gap-2 rounded-xl bg-[#d9a756] px-5 py-2.5 text-xs font-semibold text-[#08070b] transition hover:brightness-110 disabled:opacity-60"
        >
          <Plus className="h-4 w-4" />
          {isPending ? "Saving..." : "Create Ticket Tier"}
        </button>
      </form>

      {/* Existing Ticket Tiers */}
      <div className="space-y-3">
        <h2 className="text-base font-semibold text-white">
          Ticket Categories &amp; Inventory ({tickets.length})
        </h2>
        {tickets.length === 0 ? (
          <p className="rounded-2xl border border-slate-800 bg-[#0e1119] p-6 text-sm text-slate-400">
            No ticket tiers created yet.
          </p>
        ) : (
          tickets.map((tier) => {
            const totalAllocated =
              tier.onlineQuota + tier.physicalOutletQuota + tier.atGateQuota;
            return (
              <div
                key={tier.id}
                className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-5"
              >
                <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-semibold text-white">{tier.name}</h3>
                      <span className="rounded-full bg-[#d9a756]/15 px-2.5 py-0.5 text-[10px] font-semibold text-[#f0cf90] uppercase">
                        {tier.category} · Admits {tier.admitsCount}
                      </span>
                      <span className="text-sm font-bold text-white">
                        Online: {formatLkr(tier.priceLkr)}
                      </span>
                      {tier.atGatePriceLkr !== null && (
                        <span className="text-xs text-slate-400">
                          (At-Gate: {formatLkr(tier.atGatePriceLkr)})
                        </span>
                      )}
                    </div>
                    {tier.onlineBookRange && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs text-amber-300/90">
                        <BookOpen className="h-3.5 w-3.5" />
                        Online Book: {tier.onlineBookRange}
                      </p>
                    )}
                    <p className="mt-1 text-xs text-slate-400">
                      Refund Policy:{" "}
                      {REFUND_LABELS[tier.refundPolicy] ?? tier.refundPolicy}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <select
                      aria-label="Ticket status"
                      defaultValue={tier.status}
                      disabled={mutating}
                      onChange={(e) => {
                        const nextStatus = e.target.value as
                          | "coming_soon"
                          | "available"
                          | "limited"
                          | "sold_out";
                        startTransition(async () => {
                          await updateTicketStatusAction(tier.id, nextStatus);
                        });
                      }}
                      className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white"
                    >
                      <option value="coming_soon">Coming Soon</option>
                      <option value="available">Available</option>
                      <option value="limited">Limited</option>
                      <option value="sold_out">Sold Out</option>
                    </select>

                    <button
                      type="button"
                      disabled={mutating}
                      onClick={() => {
                        if (confirm(`Delete "${tier.name}"?`)) {
                          startTransition(async () => {
                            await deleteTicketTierAction(tier.id);
                          });
                        }
                      }}
                      className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                      title="Delete ticket tier"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                {/* Channel Inventory Bar */}
                <div className="grid gap-2 text-xs sm:grid-cols-4">
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    <span className="text-slate-400">Online Book</span>
                    <p className="mt-0.5 font-semibold text-emerald-300">
                      {tier.onlineSold} / {tier.onlineQuota} sold
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    <span className="text-slate-400">Physical Outlets</span>
                    <p className="mt-0.5 font-semibold text-slate-200">
                      {tier.physicalOutletQuota} allocated
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    <span className="text-slate-400">At-Gate Reserve</span>
                    <p className="mt-0.5 font-semibold text-slate-200">
                      {tier.atGateQuota} allocated
                    </p>
                  </div>
                  <div className="rounded-xl border border-slate-800 bg-slate-950/70 p-3">
                    <span className="text-slate-400">Total Printed</span>
                    <p className="mt-0.5 font-semibold text-[#f0cf90]">
                      {totalAllocated} tickets
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
