import { X } from "lucide-react";
import { FRANCHISE_BY_CODE, ROLE_SHORT, type FranchiseCode } from "@/data/ipl2015";

interface SquadModalProps {
  code: FranchiseCode;
  draftedBy: Map<string, string>;
  onClose: () => void;
}

export function SquadModal({ code, draftedBy, onClose }: SquadModalProps) {
  const franchise = FRANCHISE_BY_CODE[code];
  const availableCount = franchise.players.filter((p) => !draftedBy.has(p.id)).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-foreground/50 p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`${franchise.name} 2015 Squad`}
      onClick={onClose}
    >
      <div
        className="flex max-h-[85vh] w-full max-w-lg flex-col rounded-2xl border-2 border-foreground bg-card shadow-hard"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3 border-b-2 border-foreground p-4 sm:p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border-2 border-foreground bg-muted p-1.5">
              <img src={franchise.logoUrl} alt={franchise.name} className="h-full w-full object-contain" />
            </div>
            <div>
              <h2 className="font-display text-2xl uppercase leading-none">{franchise.name}</h2>
              <p className="mt-1 text-xs font-bold uppercase tracking-widest text-muted-foreground">
                IPL 2015 Squad · {availableCount}/{franchise.players.length} available
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close squad modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-foreground bg-background hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="overflow-y-auto p-4 sm:p-5">
          <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            {franchise.players.map((player) => {
              const owner = draftedBy.get(player.id);
              return (
                <li
                  key={player.id}
                  className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm ${
                    owner ? "border-border bg-muted/60 text-muted-foreground" : "border-border bg-card"
                  }`}
                >
                  <div className="min-w-0">
                    <p className={`truncate font-medium ${owner ? "line-through" : ""}`}>
                      {player.name}
                      {player.captain ? " (C)" : ""}
                    </p>
                    {owner && (
                      <p className="truncate text-[11px] font-bold uppercase tracking-wider text-muted-foreground">
                        Drafted · {owner}
                      </p>
                    )}
                  </div>
                  <div className="flex shrink-0 items-center gap-1">
                    {player.overseas && (
                      <span className="rounded bg-muted px-1.5 py-0.5 text-[10px] font-bold uppercase">
                        OS
                      </span>
                    )}
                    <span className="rounded border border-border px-1.5 py-0.5 text-[10px] font-bold uppercase">
                      {ROLE_SHORT[player.role]}
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}