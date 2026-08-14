'use client'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addPost, type Post } from '@/lib/slices/postsSlice'
import type { AppDispatch } from '@/lib/store'
import { Plus, X } from 'lucide-react'

export function PostForm({ onClose }: { onClose: () => void }) {
  const dispatch = useDispatch<AppDispatch>(); const [title, setTitle] = useState(''); const [body, setBody] = useState(''); const [platform, setPlatform] = useState('Blog')
  return <form className="flex flex-col gap-4 rounded-2xl border border-border bg-card p-5" onSubmit={(event) => { event.preventDefault(); if (!title.trim()) return; dispatch(addPost({ title, body: body || 'A new piece of content ready to share.', platform, status: 'draft' })); onClose() }}>
    <div className="flex items-center justify-between"><div><p className="text-sm font-semibold">Create a post</p><p className="text-xs text-muted-foreground">Dispatch an action to add a normalized entity.</p></div><button type="button" onClick={onClose} aria-label="Close form" className="rounded-md p-1 text-muted-foreground hover:bg-muted"><X className="size-4" /></button></div>
    <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Post title" className="rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
    <textarea value={body} onChange={(e) => setBody(e.target.value)} placeholder="What is this about?" rows={3} className="resize-none rounded-lg border border-input bg-background px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-ring" />
    <div className="flex gap-3"><select value={platform} onChange={(e) => setPlatform(e.target.value)} className="flex-1 rounded-lg border border-input bg-background px-3 py-2 text-sm"><option>Blog</option><option>LinkedIn</option><option>Twitter</option></select><button className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground"><Plus className="size-4" />Add post</button></div>
  </form>
}
