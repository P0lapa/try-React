import { useEffect, useState } from "react";
import type { PersonDTO } from "../types";
import { api } from "../api";
import { PersonCard } from "../components/PersonCard";

export function DashboardPage({
  onEdit,
  onDelete,
  refreshKey
}: {
  onEdit: (p: PersonDTO) => void;
  onDelete: (id: string) => Promise<void>;
  refreshKey: number
}) {
  const [today, setToday] = useState<PersonDTO[]>([]);
  const [near, setNear] = useState<PersonDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        const [t, n] = await Promise.all([api.getToday(), api.getNear(14)]);
        setToday(t);
        setNear(n);
      } finally {
        setLoading(false);
      }
    })();
  }, [refreshKey]);

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <div className="text-xl font-semibold">Сегодня ({today.length})</div>
        {loading ? (
          <div className="text-sm text-gray-500">Загрузка…</div>
        ) : (
          <div className="grid gap-3">
            {today.map((p) => (
              <PersonCard key={p.id} p={p} onEdit={onEdit} onDelete={(id) => void onDelete(id)} />
            ))}
            {!today.length && <div className="text-sm text-gray-500">Нет</div>}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <div className="text-xl font-semibold">Ближайшие 14 дней ({near.length})</div>
        {loading ? (
          <div className="text-sm text-gray-500">Загрузка…</div>
        ) : (
          <div className="grid gap-3">
            {near.map((p) => (
              <PersonCard key={p.id} p={p} onEdit={onEdit} onDelete={(id) => void onDelete(id)} />
            ))}
            {!near.length && <div className="text-sm text-gray-500">Нет</div>}
          </div>
        )}
      </section>
    </div>
  );
}
