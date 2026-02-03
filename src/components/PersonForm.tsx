import { useEffect, useState } from "react";
import type { PersonFormValues, PersonDTO } from "../types";

export function PersonForm({
  initial,
  onSubmit,
  onCancel,
}: {
  initial?: PersonDTO | null;
  onSubmit: (values: PersonFormValues, photo?: File | null) => Promise<void>;
  onCancel: () => void;
}) {
  const [values, setValues] = useState<PersonFormValues>({
    firstName: "",
    lastName: "",
    middleName: "",
    birthDate: "",
  });
  const [photo, setPhoto] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const isEdit = Boolean(initial?.id);

  useEffect(() => {
    if (!initial) return;
    setValues({
      id: initial.id,
      firstName: initial.firstName,
      lastName: initial.lastName,
      middleName: initial.middleName ?? "",
      birthDate: initial.birthDate,
    });
    setPhoto(null);
  }, [initial]);

  const set = (k: keyof PersonFormValues, v: string) => setValues((s) => ({ ...s, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await onSubmit(values, photo);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <input
          className="rounded-xl border px-3 py-2"
          placeholder="Имя"
          value={values.firstName}
          onChange={(e) => set("firstName", e.target.value)}
          required
        />
        <input
          className="rounded-xl border px-3 py-2"
          placeholder="Фамилия"
          value={values.lastName}
          onChange={(e) => set("lastName", e.target.value)}
          required
        />
        <input
          className="rounded-xl border px-3 py-2 sm:col-span-2"
          placeholder="Отчество (опционально)"
          value={values.middleName ?? ""}
          onChange={(e) => set("middleName", e.target.value)}
        />
        <input
          className="rounded-xl border px-3 py-2"
          type="date"
          value={values.birthDate}
          onChange={(e) => set("birthDate", e.target.value)}
          required
        />
        <input
          className="rounded-xl border px-3 py-2"
          type="file"
          accept="image/*"
          onChange={(e) => setPhoto(e.target.files?.[0] ?? null)}
        />
      </div>

      <div className="flex gap-2">
        <button
          disabled={saving}
          className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white disabled:opacity-60"
          type="submit"
        >
          {isEdit ? "Обновить" : "Добавить"}
        </button>
        <button className="rounded-xl border px-4 py-2 text-sm hover:bg-gray-50" type="button" onClick={onCancel}>
          Отмена
        </button>
      </div>

      {isEdit && <div className="text-xs text-gray-500">Фото можно не выбирать — останется прежнее.</div>}
    </form>
  );
}
