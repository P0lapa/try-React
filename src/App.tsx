import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { useMemo, useState } from "react";
import type { PersonDTO, PersonFormValues } from "./types";
import { api } from "./api";
import { Modal } from "./components/Modal";
import { PersonForm } from "./components/PersonForm";
import { DashboardPage } from "./pages/DashboardPage";
import { AllPage } from "./pages/AllPage";
import "./index.css";

export default function App() {
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<PersonDTO | null>(null);
  const [refreshKey, setRefreshKey] = useState(0);

    const reload = () => setRefreshKey((k) => k + 1);

  const openCreate = () => {
    setEditing(null);
    setModalOpen(true);
  };

  const openEdit = (p: PersonDTO) => {
    setEditing(p);
    setModalOpen(true);
  };

  const closeModal = () => setModalOpen(false);

  const submit = async (values: PersonFormValues, photo?: File | null) => {
    if (values.id) await api.updateWithPhoto(values.id, values, photo ?? null);
    else await api.createWithPhoto(values, photo ?? null);

    setModalOpen(false);
    reload();
  };


  const remove = async (id: string) => {
    const ok = window.confirm("Удалить?");
    if (!ok) return;
    await api.remove(id);
    reload();
  };

  const navClass = useMemo(
    () => (p: { isActive: boolean }) =>
      `rounded-xl px-3 py-2 text-sm ${p.isActive ? "bg-black text-white" : "hover:bg-gray-100"}`,
    []
  );

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-50">
        <div className="mx-auto max-w-4xl px-4 py-6">
          <div className="mb-6 flex items-center justify-between gap-3">
            <div>
              <div className="text-2xl font-bold">Поздравлятор</div>
              <div className="text-sm text-gray-600">Сегодня, ближайшие, все дни рождения</div>
            </div>
            <button className="rounded-xl bg-black px-4 py-2 text-sm font-semibold text-white" onClick={openCreate}>
              + Добавить
            </button>
          </div>

          <div className="mb-6 flex gap-2">
            <NavLink to="/" className={navClass} end>
              Сегодня и ближайшие
            </NavLink>
            <NavLink to="/all" className={navClass}>
              Все
            </NavLink>
          </div>

          <Routes>
            <Route path="/" element={<DashboardPage onEdit={openEdit} onDelete={remove} refreshKey={refreshKey} />} />
            <Route path="/all" element={<AllPage onEdit={openEdit} onDelete={remove} refreshKey={refreshKey} />} />
          </Routes>
          
        </div>

        <Modal
          open={modalOpen}
          title={editing ? "Редактирование" : "Добавление"}
          onClose={closeModal}
        >
          <PersonForm
            initial={editing}
            onSubmit={submit}
            onCancel={closeModal}
          />
        </Modal>
      </div>
    </BrowserRouter>
  );
}

