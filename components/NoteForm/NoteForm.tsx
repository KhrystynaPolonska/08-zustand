'use client';

import { useState } from 'react';
import css from './NoteForm.module.css';
import { useNoteStore, initialDraft } from '@/lib/store/noteStore';
import { useRouter } from 'next/navigation';
import { createNote } from '@/lib/api';

export default function NoteForm() {
  const router = useRouter();

  const draft = useNoteStore((state) => state.draft);
  const setDraft = useNoteStore((state) => state.setDraft);
  const clearDraft = useNoteStore((state) => state.clearDraft);

  const [form, setForm] = useState(draft ?? initialDraft);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;

    const updated = { ...form, [name]: value };
    setForm(updated);

    setDraft(updated);
  };

  const handleSubmit = async (formData: FormData) => {
    const title = formData.get('title') as string;
    const content = formData.get('content') as string;
    const tag = formData.get('tag') as string;

    await createNote({ title, content, tag });

    clearDraft(); 
    router.back(); 
  };

  const handleCancel = () => {
    router.back(); 
  };

  return (
    <form className={css.form} action={handleSubmit}>
      {/* TITLE */}
      <div className={css.formGroup}>
        <label htmlFor="title">Title</label>
        <input
          id="title"
          className={css.input}
          type="text"
          name="title"
          value={form.title}
          onChange={handleChange}
          required
        />
      </div>

      {/* CONTENT */}
      <div className={css.formGroup}>
        <label htmlFor="content">Content</label>
        <textarea
          id="content"
          className={css.textarea}
          name="content"
          value={form.content}
          onChange={handleChange}
          rows={6}
          required
        />
      </div>

      {/* TAG */}
      <div className={css.formGroup}>
        <label htmlFor="tag">Tag</label>
        <select
          id="tag"
          className={css.select}
          name="tag"
          value={form.tag}
          onChange={handleChange}
        >
          <option value="Todo">Todo</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
          <option value="Meeting">Meeting</option>
          <option value="Shopping">Shopping</option>
        </select>
      </div>

      {/* ACTIONS */}
      <div className={css.actions}>
        <button className={css.submitButton} type="submit">
          Create
        </button>

        <button
          className={css.cancelButton}
          type="button"
          onClick={handleCancel}
        >
          Cancel
        </button>
      </div>
    </form>
  );
}