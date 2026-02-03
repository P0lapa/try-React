import type { PersonDTO, PersonFormValues } from "./types";

async function json<T>(res: Response) {
  if (!res.ok) throw new Error(await res.text());
  return (await res.json()) as T;
}

export const api = {
  getAll: async () => json<PersonDTO[]>(await fetch("/api/persons")),
  getToday: async () => json<PersonDTO[]>(await fetch("/api/persons/today")),
  getNear: async (days = 14) => json<PersonDTO[]>(await fetch(`/api/persons/near?days=${days}`)),

  createWithPhoto: async (values: PersonFormValues, photo?: File | null) => {
    const fd = new FormData();
    fd.append("firstName", values.firstName);
    fd.append("lastName", values.lastName);
    if (values.middleName) fd.append("middleName", values.middleName);
    fd.append("birthDate", values.birthDate);
    if (photo) fd.append("photo", photo);
    const res = await fetch("/api/persons/with-photo", { method: "POST", body: fd });
    if (!res.ok) throw new Error(await res.text());
  },

  updateWithPhoto: async (id: string, values: PersonFormValues, photo?: File | null) => {
    const fd = new FormData();
    fd.append("firstName", values.firstName);
    fd.append("lastName", values.lastName);
    if (values.middleName) fd.append("middleName", values.middleName);
    fd.append("birthDate", values.birthDate);
    if (photo) fd.append("photo", photo);
    const res = await fetch(`/api/persons/${id}/with-photo`, { method: "PATCH", body: fd });
    if (!res.ok) throw new Error(await res.text());
  },

  remove: async (id: string) => {
    const res = await fetch(`/api/persons/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(await res.text());
  },
};
