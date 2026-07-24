'use client';

import { useState } from 'react';
import RichTextEditor from './RichTextEditor';

const TEMPLATES = ['default', 'home', 'about', 'services', 'contact', 'docs'];

export default function PageForm({ initial, onSubmit, submitLabel }) {
  const [form, setForm] = useState({
    title: initial?.title || '',
    slug: initial?.slug || '',
    template: initial?.template || 'default',
    status: initial?.status || 'draft',
    metaTitle: initial?.metaTitle || '',
    metaDescription: initial?.metaDescription || '',
    contentHtml: initial?.contentHtml || '',
    featuredImage: initial?.featuredImage || '',
  });

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="card space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Title</label>
          <input className="input-field" value={form.title} onChange={set('title')} required />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Slug <span className="text-slate-400 font-normal">(leave blank to auto-generate)</span>
            </label>
            <input className="input-field" value={form.slug} onChange={set('slug')} placeholder="e.g. about-us" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Template</label>
            <select className="input-field" value={form.template} onChange={set('template')}>
              {TEMPLATES.map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Featured Image URL</label>
          <input
            className="input-field"
            value={form.featuredImage}
            onChange={set('featuredImage')}
            placeholder="/uploads/example.jpg or full URL"
          />
        </div>
      </div>

      <div className="card">
        <label className="block text-sm font-medium text-slate-700 mb-2">Content</label>
        <RichTextEditor value={form.contentHtml} onChange={(html) => setForm({ ...form, contentHtml: html })} />
      </div>

      <div className="card space-y-4">
        <h3 className="font-semibold text-slate-800">SEO Metadata</h3>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Meta Title</label>
          <input className="input-field" value={form.metaTitle} onChange={set('metaTitle')} />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Meta Description</label>
          <textarea
            className="input-field"
            rows={3}
            value={form.metaDescription}
            onChange={set('metaDescription')}
          />
        </div>
      </div>

      <div className="card flex items-center justify-between">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
          <select className="input-field" value={form.status} onChange={set('status')}>
            <option value="draft">Draft</option>
            <option value="published">Published</option>
          </select>
        </div>
        <button type="submit" className="btn-primary">{submitLabel}</button>
      </div>
    </form>
  );
}
