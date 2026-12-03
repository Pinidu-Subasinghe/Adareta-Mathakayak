"use client";

import { useActionState, useTransition } from "react";
import { AlertCircle, CheckCircle2, Plus, Trash2 } from "lucide-react";
import {
  createTicketPriceAction,
  deleteTicketPriceAction,
  updateTicketPriceStatusAction,
  type ActionState,
} from "@/app/actions/admin";
import type { TicketPriceRecord } from "@/db/schema";
import { formatLkr } from "@/lib/utils";

const initialState: ActionState = { ok: false, message: "" };

export function TicketManagerClient({
  tickets,
}: {
  tickets: TicketPriceRecord[];
}) {
  const [state, formAction, isPending] = useActionState(
    createTicketPriceAction,
    initialState
  );
  const [mutating, startTransition] = useTransition();

  return (
    <div className="space-y-8">
      <form
        action={formAction}
        className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-6"
      >
        <div>
          <h2 className="text-base font-semibold text-white">
            Add Ticket Price Card
          </h2>
          <p className="mt-1 text-xs text-slate-400">
            Displays ticket pricing on the Home Page and links buyers directly
            to your main Tickets Ministry event page.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Ticket Name *
            </label>
            <input
              name="name"
              required
              placeholder="General / Couple / VIP"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Price (LKR) *
            </label>
            <input
              type="number"
              name="priceLkr"
              required
              min={0}
              step={100}
              placeholder="5000"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Status
            </label>
            <select
              name="status"
              defaultValue="available"
              className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
            >
              <option value="available">Available</option>
              <option value="limited">Limited</option>
              <option value="sold_out">Sold Out</option>
              <option value="coming_soon">Coming Soon</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-slate-300">
              Short Subtitle (Optional)
            </label>
            <input
              name="subtitle"
              placeholder="Admits 2 Guests · Reserved Zone"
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
            Included Perks (One per line, optional)
          </label>
          <textarea
            name="perksText"
            rows={3}
            placeholder={"General Arena Entry\nFood & Beverage Zone Access"}
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-xs font-medium text-slate-300">
            Custom Tickets Ministry URL (Optional — leave blank to use main link)
          </label>
          <input
            type="url"
            name="customTicketUrl"
            placeholder="https://ticketsministry.com/..."
            className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-[#d9a756] focus:outline-none"
          />
        </div>

        <label className="flex items-center gap-2 text-sm text-slate-300">
          <input
            type="checkbox"
            name="isHighlighted"
            className="h-4 w-4 accent-[#d9a756]"
          />
          Highlight this card with a gold border (e.g. Popular / VIP)
        </label>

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
          className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl bg-[#d9a756] px-5 py-2.5 text-center text-xs font-semibold text-[#08070b] transition hover:brightness-110 disabled:opacity-60 sm:w-auto"
        >
          <Plus className="h-4 w-4 shrink-0" />
          <span>{isPending ? "Saving..." : "Add Ticket Price"}</span>
        </button>
      </form>

      <div className="space-y-3">
        <h2 className="text-base font-semibold text-white">
          Ticket Price Cards ({tickets.length})
        </h2>
        {tickets.length === 0 ? (
          <p className="rounded-2xl border border-slate-800 bg-[#0e1119] p-6 text-sm text-slate-400">
            No ticket price cards added yet. Add General, Couple, or VIP cards
            above.
          </p>
        ) : (
          tickets.map((tier) => (
            <div
              key={tier.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-800 bg-[#0e1119] p-5 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-white">{tier.name}</h3>
                  <span className="text-sm font-bold text-[#f0cf90]">
                    {formatLkr(tier.priceLkr)}
                  </span>
                  {tier.isHighlighted && (
                    <span className="rounded-full bg-[#d9a756]/20 px-2.5 py-0.5 text-[10px] font-semibold text-[#f0cf90] uppercase">
                      Highlighted
                    </span>
                  )}
                </div>
                {tier.subtitle && (
                  <p className="mt-1 text-xs text-slate-400">{tier.subtitle}</p>
                )}
              </div>

              <div className="flex items-center gap-2">
                <select
                  aria-label="Ticket status"
                  defaultValue={tier.status}
                  disabled={mutating}
                  onChange={(e) => {
                    const nextStatus = e.target.value as
                      | "available"
                      | "limited"
                      | "sold_out"
                      | "coming_soon";
                    startTransition(async () => {
                      await updateTicketPriceStatusAction(tier.id, nextStatus);
                    });
                  }}
                  className="rounded-xl border border-slate-700 bg-slate-950 px-3 py-1.5 text-xs text-white"
                >
                  <option value="available">Available</option>
                  <option value="limited">Limited</option>
                  <option value="sold_out">Sold Out</option>
                  <option value="coming_soon">Coming Soon</option>
                </select>

                <button
                  type="button"
                  disabled={mutating}
                  onClick={() => {
                    if (confirm(`Delete "${tier.name}"?`)) {
                      startTransition(async () => {
                        await deleteTicketPriceAction(tier.id);
                      });
                    }
                  }}
                  className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-2 text-rose-300 hover:bg-rose-500/20"
                  title="Delete ticket price"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
