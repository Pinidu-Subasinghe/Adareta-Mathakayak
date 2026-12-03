"use client";

import { useActionState, useTransition } from "react";
import { AlertCircle, CheckCircle2, Plus, Trash2 } from "lucide-react";
import {
  createTicketPriceAction,
  deleteTicketPriceAction,
  updateTicketPriceStatusAction,
  updateTicketPriceThemeAction,
  type ActionState,
} from "@/app/actions/admin";
import type { TicketPriceRecord } from "@/db/schema";
import {
  resolveTicketThemes,
  TICKET_THEME_OPTIONS,
  type TicketCardThemeId,
} from "@/lib/ticket-themes";
import { formatLkr } from "@/lib/utils";

const initialState: ActionState = { ok: false, message: "" };

const INPUT_CLS =
  "w-full rounded-xl border border-[#d9c8d0] bg-white px-3.5 py-2.5 text-sm text-[#261019] placeholder:text-[#9c7f8c] focus:border-[#8b1840] focus:ring-2 focus:ring-[#8b1840]/15 focus:outline-none";

const LABEL_CLS = "mb-1.5 block text-sm font-semibold text-[#351120]";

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
    <div className="space-y-8 pb-8">
      <form
        action={formAction}
        className="space-y-5 rounded-2xl border border-[#e5d8de] bg-white p-5 shadow-xs sm:p-6"
      >
        <div className="border-b border-[#f0e5ea] pb-3.5">
          <h2 className="text-base font-bold text-[#350d1c]">
            Add Ticket Price Card
          </h2>
          <p className="mt-0.5 text-xs text-[#7c5566]">
            Shows ticket pricing on the Home Page and links buyers directly to
            Tickets Ministry.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className={LABEL_CLS}>Ticket Name *</label>
            <input
              name="name"
              required
              placeholder="General / Couple / VIP"
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Price (LKR) *</label>
            <input
              type="number"
              name="priceLkr"
              required
              min={0}
              step={100}
              placeholder="5000"
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Status</label>
            <select
              name="status"
              defaultValue="available"
              className={INPUT_CLS}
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
            <label className={LABEL_CLS}>Short Subtitle (Optional)</label>
            <input
              name="subtitle"
              placeholder="Admits 2 Guests · Reserved Zone"
              className={INPUT_CLS}
            />
          </div>

          <div>
            <label className={LABEL_CLS}>Display Order</label>
            <input
              type="number"
              name="displayOrder"
              defaultValue={0}
              min={0}
              className={INPUT_CLS}
            />
          </div>
        </div>

        <div>
          <label className={LABEL_CLS}>
            Included Perks (One per line, optional)
          </label>
          <textarea
            name="perksText"
            rows={3}
            placeholder={"General Arena Entry\nFood & Beverage Zone Access"}
            className={INPUT_CLS}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label className={LABEL_CLS}>Card Color Tier</label>
            <select
              name="cardTheme"
              defaultValue="auto"
              className={INPUT_CLS}
            >
              {TICKET_THEME_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={LABEL_CLS}>
              Custom Link Override (Optional)
            </label>
            <input
              type="url"
              name="customTicketUrl"
              placeholder="Leave blank (uses main Tickets Ministry button)"
              className={INPUT_CLS}
            />
          </div>
        </div>

        {state.message && (
          <p
            className={`flex items-center gap-2 text-sm font-semibold ${
              state.ok ? "text-emerald-700" : "text-rose-700"
            }`}
          >
            {state.ok ? (
              <CheckCircle2 className="h-4 w-4 shrink-0" />
            ) : (
              <AlertCircle className="h-4 w-4 shrink-0" />
            )}
            {state.message}
          </p>
        )}

        <div>
          <button
            type="submit"
            disabled={isPending}
            className="velvet-button inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-center text-sm font-semibold text-white transition active:scale-95 disabled:opacity-60 sm:w-auto"
          >
            <Plus className="h-4 w-4 shrink-0" />
            <span>{isPending ? "Saving..." : "Add Ticket Price"}</span>
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <h2 className="text-base font-bold text-[#350d1c]">
          Ticket Price Cards ({tickets.length})
        </h2>
        {tickets.length === 0 ? (
          <p className="rounded-2xl border border-[#e5d8de] bg-white p-6 text-sm text-[#744b5c]">
            No ticket price cards added yet. Add General, Couple, or VIP cards
            above.
          </p>
        ) : (
          (() => {
            const themeMap = resolveTicketThemes(tickets);
            return tickets.map((tier) => {
              const theme = themeMap.get(tier.id)!;
              return (
                <div
                  key={tier.id}
                  className={`relative flex flex-col justify-between gap-4 overflow-hidden rounded-2xl p-5 transition sm:flex-row sm:items-center ${theme.cardClass}`}
                >
                  {/* Top Color Accent Strip */}
                  <div
                    aria-hidden="true"
                    className={`absolute top-0 right-0 left-0 h-1.5 ${theme.accentBarClass}`}
                  />

                  <div className="min-w-0 pt-0.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <h3 className={`text-base font-bold ${theme.titleClass}`}>
                        {tier.name}
                      </h3>
                      <span
                        className={`rounded-lg px-2.5 py-0.5 text-sm font-bold ${
                          theme.isDark
                            ? "bg-white/15 text-[#ffe29a]"
                            : "bg-white/75 text-[#7c1438] ring-1 ring-[#9d174d]/15"
                        }`}
                      >
                        {formatLkr(tier.priceLkr)}
                      </span>
                    </div>
                    {tier.subtitle && (
                      <p className={`mt-1 text-xs ${theme.subtitleClass}`}>
                        {tier.subtitle}
                      </p>
                    )}
                  </div>

                  <div className="flex shrink-0 flex-wrap items-center gap-2">
                    <select
                      aria-label="Card color theme"
                      value={tier.cardTheme || "auto"}
                      disabled={mutating}
                      onChange={(e) => {
                        const nextTheme = e.target.value as TicketCardThemeId;
                        startTransition(async () => {
                          await updateTicketPriceThemeAction(
                            tier.id,
                            nextTheme
                          );
                        });
                      }}
                      className="rounded-xl border border-[#d9c8d0] bg-white/95 px-3 py-2 text-xs font-semibold text-[#350d1c] shadow-xs"
                    >
                      {TICKET_THEME_OPTIONS.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>

                    <select
                      aria-label="Ticket status"
                      value={tier.status}
                      disabled={mutating}
                      onChange={(e) => {
                        const nextStatus = e.target.value as
                          | "available"
                          | "limited"
                          | "sold_out"
                          | "coming_soon";
                        startTransition(async () => {
                          await updateTicketPriceStatusAction(
                            tier.id,
                            nextStatus
                          );
                        });
                      }}
                      className="rounded-xl border border-[#d9c8d0] bg-white/95 px-3 py-2 text-xs font-semibold text-[#350d1c] shadow-xs"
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
                      className="rounded-xl border border-rose-200 bg-white/95 p-2.5 text-rose-700 shadow-xs transition hover:bg-rose-50"
                      title="Delete ticket price"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            });
          })()
        )}
      </div>
    </div>
  );
}
