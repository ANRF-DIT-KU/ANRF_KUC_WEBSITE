import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Calendar,
  ExternalLink,
  MapPin,
  Pencil,
  Plus,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  createEventApi,
  deleteEventApi,
  fetchEventsApi,
  updateEventApi,
} from "../../api";
import { AccountRole, EventItem } from "../../types";
import {
  Alert,
  Button,
  Card,
  DashboardTitle,
  EmptyState,
  Field,
  FilePicker,
  formatBytes,
  inputCls,
} from "../../components/dashboard/ui";

const MAX_IMAGE = 10 * 1024 * 1024;

type Form = {
  title: string;
  type: string;
  date: string;
  location: string;
  description: string;
  registrationUrl: string;
};

const emptyForm: Form = {
  title: "",
  type: "Conference",
  date: "",
  location: "",
  description: "",
  registrationUrl: "",
};

const formatRoleLabel = (role?: AccountRole | null) =>
  role === "admin" ? "Admin" : role === "pi" ? "PI" : role === "member" ? "Team" : "";

export const ManageEvents: React.FC = () => {
  const { activeProjectId, isAdmin } = useAuth();
  const queryClient = useQueryClient();
  const pid = activeProjectId;

  const { data: items = [] } = useQuery({
    queryKey: ["events", isAdmin ? "all" : pid],
    queryFn: () => fetchEventsApi(isAdmin ? undefined : pid),
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Form>(emptyForm);
  const [image, setImage] = useState<File | null>(null);
  const [removeImage, setRemoveImage] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const editing = editingId ? items.find((ev) => ev.id === editingId) : undefined;

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        projectId: pid,
        title: form.title,
        type: form.type,
        date: form.date,
        location: form.location,
        description: form.description,
        registrationUrl: form.registrationUrl.trim(),
        image,
        removeImage,
      };
      if (editing) return updateEventApi(editing.id, payload);
      return createEventApi(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
      setNotice(editing ? "Event updated." : "Event published.");
      close();
    },
    onError: (err: Error) => {
      setError(err.message || "Could not save event.");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteEventApi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
      setNotice("Event deleted.");
    },
  });

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setImage(null);
    setRemoveImage(false);
    setError("");
    setShowForm(true);
  };

  const openEdit = (ev: EventItem) => {
    setEditingId(ev.id);
    setForm({
      title: ev.title,
      type: ev.type,
      date: ev.date,
      location: ev.location,
      description: ev.description,
      registrationUrl: ev.registrationUrl ?? "",
    });
    setImage(null);
    setRemoveImage(false);
    setError("");
    setShowForm(true);
  };

  const close = () => {
    setShowForm(false);
    setEditingId(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (image && image.size > MAX_IMAGE) {
      setError(`Image is too large (max ${formatBytes(MAX_IMAGE)}).`);
      return;
    }
    saveMutation.mutate();
  };

  const handleDelete = (ev: EventItem) => {
    if (!confirm(`Delete event "${ev.title}"? This cannot be undone.`)) return;
    deleteMutation.mutate(ev.id);
  };

  return (
    <div className="space-y-6">
      <DashboardTitle
        title="Manage Events"
        subtitle="Add conferences, workshops, and guest lectures. They appear on the Home page and News & Events page."
      />

      {notice && <Alert kind="success">{notice}</Alert>}

      {showForm && (
        <Card
          title={editing ? "Edit event" : "New event"}
          actions={
            <Button variant="ghost" size="sm" onClick={close} aria-label="Close form">
              <X size={14} />
            </Button>
          }
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <Alert kind="error">{error}</Alert>}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Event type">
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className={inputCls}
                >
                  <option value="Conference">Conference</option>
                  <option value="Workshop">Workshop</option>
                  <option value="Guest Lecture">Guest Lecture</option>
                  <option value="Seminar">Seminar</option>
                  <option value="Symposium">Symposium</option>
                </select>
              </Field>
              <Field label="Date(s)">
                <input
                  required
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  placeholder="e.g. December 18, 2026"
                  className={inputCls}
                />
              </Field>
            </div>

            <Field label="Event title">
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputCls}
              />
            </Field>

            <Field label="Location / Venue">
              <input
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. Seminar Complex, Kannur University & Hybrid"
                className={inputCls}
              />
            </Field>

            <Field label="Description">
              <textarea
                required
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className={inputCls}
              />
            </Field>

            <Field
              label="Event banner / image"
              hint={`Optional. JPG, PNG, or WEBP (max ${formatBytes(MAX_IMAGE)}).`}
            >
              <FilePicker
                accept="image/jpeg,image/png,image/webp"
                label={
                  image ? `${image.name} (${formatBytes(image.size)})` : "No image chosen"
                }
                onFiles={(files) => {
                  setImage(files[0] ?? null);
                  if (files[0]) setRemoveImage(false);
                }}
              />
              {editing?.imageUrl && !image && (
                <label className="mt-2 inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={removeImage}
                    onChange={(e) => setRemoveImage(e.target.checked)}
                  />
                  <span>Remove current image</span>
                </label>
              )}
            </Field>

            <Field
              label="Registration / Details URL"
              hint="Optional. Must start with https:// or http://"
            >
              <input
                type="url"
                value={form.registrationUrl}
                onChange={(e) => setForm({ ...form, registrationUrl: e.target.value })}
                placeholder="https://..."
                className={inputCls}
              />
            </Field>

            <div className="flex gap-3 pt-2">
              <Button type="submit" disabled={saveMutation.isPending}>
                {saveMutation.isPending
                  ? "Saving…"
                  : editing
                    ? "Save changes"
                    : "Publish event"}
              </Button>
              <Button type="button" variant="secondary" onClick={close}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      <Card
        title={`Events (${items.length})`}
        actions={
          !showForm && (
            <Button size="sm" onClick={openNew}>
              <Plus size={14} />
              New event
            </Button>
          )
        }
      >
        {items.length === 0 ? (
          <EmptyState>No events published yet.</EmptyState>
        ) : (
          <ul className="divide-y divide-slate-200">
            {items.map((ev) => (
              <li
                key={ev.id}
                className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-4"
              >
                {ev.imageUrl && (
                  <img
                    src={ev.imageUrl}
                    alt={ev.title}
                    className="w-full sm:w-28 h-24 object-cover rounded-md border border-slate-200 shrink-0"
                    loading="lazy"
                  />
                )}
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-amber-800 flex flex-wrap items-center gap-2">
                    <span>{ev.type}</span>
                    {ev.addedBy && (
                      <span className="inline-flex items-center gap-1 text-[11px] font-medium normal-case px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">
                        <UserCheck size={11} />
                        Added by {ev.addedBy}
                        {ev.addedByRole ? ` (${formatRoleLabel(ev.addedByRole)})` : ""}
                      </span>
                    )}
                  </div>
                  <div className="font-semibold text-slate-900 mt-0.5">{ev.title}</div>
                  <p className="text-sm text-slate-600 line-clamp-2">{ev.description}</p>
                  <div className="flex flex-wrap gap-3 text-xs text-slate-500 mt-1.5">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={12} /> {ev.date}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <MapPin size={12} /> {ev.location}
                    </span>
                    {ev.registrationUrl && /^https?:\/\//i.test(ev.registrationUrl) && (
                      <a
                        href={ev.registrationUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#0f766e] hover:underline"
                      >
                        <ExternalLink size={12} /> Link
                      </a>
                    )}
                  </div>
                </div>
                <div className="flex gap-2 shrink-0 items-start">
                  <Button variant="secondary" size="sm" onClick={() => openEdit(ev)}>
                    <Pencil size={13} /> Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(ev)}>
                    <Trash2 size={13} /> Delete
                  </Button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </Card>
    </div>
  );
};
