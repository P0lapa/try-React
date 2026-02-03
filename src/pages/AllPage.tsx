import { useEffect, useState } from "react";
import type { PersonDTO } from "../types";
import { api } from "../api";
import { PersonCard } from "../components/PersonCard";

export function AllPage({
  onEdit,
  onDelete,
  refreshKey,
}: {
  onEdit: (p: PersonDTO) => void;
  onDelete: (id: string) => Promise<void>;
  refreshKey: number;
}) {
  const [persons, setPersons] = useState<PersonDTO[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      setLoading(true);
      try {
        setPersons(await api.getAll());
      } finally {
        setLoading(false);
      }
    })();
  }, [refreshKey]);

  return (
    <div className="space-y-4">
      <div className="text-xl font-semibold">Все ({persons.length})</div>
      {loading ? (
        <div className="text-sm text-gray-500">Загрузка…</div>
      ) : (
        <div className="grid gap-3">
          {persons.map((p) => (
            <PersonCard key={p.id} p={p} onEdit={onEdit} onDelete={(id) => void onDelete(id)} />
          ))}
        </div>
      )}
    </div>
  );
}
