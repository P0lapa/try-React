import type { PersonDTO } from "../types";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("ru-RU");
}

export function PersonCard({
  p,
  onEdit,
  onDelete,
  actions = true,
}: {
  p: PersonDTO;
  onEdit?: (p: PersonDTO) => void;
  onDelete?: (id: string) => void;
  actions?: boolean;
}) {
  const fullName = [p.lastName, p.firstName, p.middleName].filter(Boolean).join(" ");

  return (
    <div className="flex gap-4 rounded-2xl border bg-white p-4 shadow-sm">
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-gray-100">
        {p.photoPath ? (
        <img src={p.photoPath} alt={fullName} className="h-full w-full object-cover" />
        ) : (
        <div className="flex h-full w-full items-center justify-center text-sm text-gray-400">No photo</div>
        )}

      </div>

      <div className="min-w-0 flex-1">
        <div className="truncate text-base font-semibold">{fullName}</div>
        <div className="text-sm text-gray-600">{formatDate(p.birthDate)}</div>
      </div>

      {actions && (
        <div className="flex items-center gap-2">
          <button
            className="rounded-xl border px-3 py-2 text-sm hover:bg-gray-50"
            onClick={() => onEdit?.(p)}
          >
            Редактировать
          </button>
          <button
            className="rounded-xl border border-red-200 px-3 py-2 text-sm text-red-600 hover:bg-red-50"
            onClick={() => onDelete?.(p.id)}
          >
            Удалить
          </button>
        </div>
      )}
    </div>
  );
}
