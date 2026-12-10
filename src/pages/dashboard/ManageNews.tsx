import React, { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ExternalLink, Pencil, Plus, Trash2, X } from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import {
  createNewsApi,
  deleteNewsApi,
  fetchNewsApi,
  updateNewsApi,
} from "../../api";
import { NewsItem } from "../../types";
import {
  Alert,
  Button,
  Card,
  DashboardTitle,
  EmptyState,
  Field,
  inputCls,
} from "../../components/dashboard/ui";

type Form = {
  title: string;
  summary: string;
  category: string;
  publishDate: string;
  link: string;
};

const emptyForm: Form = {
  title: "",
  summary: "",
  category: "Announcement",
  publishDate: "",
  link: "",
};

export const ManageNews: React.FC = () => {
  const { activeProjectId, isAdmin } = useAuth();
  const queryClient = useQueryClient();
  const pid = activeProjectId;

  const { data: items = [] } = useQuery({
    queryKey: ["news", isAdmin ? "all" : pid],
    queryFn: () => fetchNewsApi(isAdmin ? undefined : pid),
  });

  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Form>(emptyForm);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  const editing = editingId ? items.find((n) => n.id === editingId) : undefined;

  const saveMutation = useMutation({
    mutationFn: async () => {
      const payload = {
        projectId: pid,
        title: form.title,
        summary: form.summary,
        category: form.category,
        publishDate: form.publishDate,
        link: form.link.trim() || undefined,
      };
      if (editing) return updateNewsApi(editing.id, payload);
      return createNewsApi(payload);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["news"] });
      setNotice(editing ? "News item updated." : "News item published.");
      close();
    },
    onError: (err: Error) => {
      setError(err.message || "Could not save news item.");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNewsApi(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["news"] });
      setNotice("News item deleted.");
    },
  });

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setError("");
    setShowForm(true);
  };

  const openEdit = (n: NewsItem) => {
    setEditingId(n.id);
    setForm({
      title: n.title,
      summary: n.summary,
      category: n.category,
      publishDate: n.publishDate,
      link: n.link ?? "",
    });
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
    saveMutation.mutate();
  };

  const handleDelete = (n: NewsItem) => {
    if (!confirm(`Delete news "${n.title}"? This cannot be undone.`)) return;
    deleteMutation.mutate(n.id);
  };

  return (
    <div className="space-y-6">
      <DashboardTitle
        title="Manage News"
        subtitle="Publish news and announcements. They appear on the Home page and News & Events page."
      />

      {notice && <Alert kind="success">{notice}</Alert>}

      {showForm && (
        <Card
          title={editing ? "Edit news item" : "New news item"}
          actions={
            <Button variant="ghost" size="sm" onClick={close} aria-label="Close form">
              <X size={14} />
            </Button>
          }
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && <Alert kind="error">{error}</Alert>}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="Category">
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className={inputCls}
                >
                  <option value="Announcement">Announcement</option>
                  <option value="Milestone">Milestone</option>
                  <option value="Grant">Grant</option>
                  <option value="Publication">Publication</option>
                  <option value="Fellowship">Fellowship</option>
                </select>
              </Field>
              <Field label="Publish date">
                <input
                  required
                  value={form.publishDate}
                  onChange={(e) => setForm({ ...form, publishDate: e.target.value })}
                  placeholder="e.g. 10 DEC 2026"
                  className={inputCls}
                />
              </Field>
            </div>

            <Field label="Headline / Title">
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className={inputCls}
              />
            </Field>

            <Field label="Summary">
              <textarea
                required
                rows={3}
                value={form.summary}
                onChange={(e) => setForm({ ...form, summary: e.target.value })}
                className={inputCls}
              />
            </Field>

            <Field label="Reference link" hint="Optional. Must start with https:// or http://">
              <input
                type="url"
                value={form.link}
                onChange={(e) => setForm({ ...form, link: e.target.value })}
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
                    : "Publish news"}
              </Button>
              <Button type="button" variant="secondary" onClick={close}>
                Cancel
              </Button>
            </div>
          </form>
        </Card>
      )}

      <Card
        title={`News items (${items.length})`}
        actions={
          !showForm && (
            <Button size="sm" onClick={openNew}>
              <Plus size={14} />
              New news item
            </Button>
          )
        }
      >
        {items.length === 0 ? (
          <EmptyState>No news items published yet.</EmptyState>
        ) : (
          <ul className="divide-y divide-slate-200">
            {items.map((n) => (
              <li key={n.id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row gap-3">
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-[#0f766e]">
                    {n.category} · <span className="text-slate-400">{n.publishDate}</span>
                  </div>
                  <div className="font-semibold text-slate-900 mt-0.5">{n.title}</div>
                  <p className="text-sm text-slate-600 line-clamp-2">{n.summary}</p>
                  {n.link && /^https?:\/\//i.test(n.link) && (
                    <a
                      href={n.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-[#0b2344] mt-1"
                    >
                      <ExternalLink size={12} /> Reference link
                    </a>
                  )}
                </div>
                <div className="flex gap-2 shrink-0 items-start">
                  <Button variant="secondary" size="sm" onClick={() => openEdit(n)}>
                    <Pencil size={13} /> Edit
                  </Button>
                  <Button variant="danger" size="sm" onClick={() => handleDelete(n)}>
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
