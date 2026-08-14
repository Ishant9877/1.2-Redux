'use client'
import { useDispatch, useSelector } from 'react-redux'
import { deletePost } from '@/lib/slices/postsSlice'
import { selectPosts, type AppDispatch, type RootState } from '@/lib/store'
import { FileText, Trash2 } from 'lucide-react'

export function PostsList() { const dispatch = useDispatch<AppDispatch>(); const posts = useSelector(selectPosts); return <div className="flex flex-col divide-y divide-border">{posts.map((post) => <article key={post.id} className="flex items-start gap-4 py-4 first:pt-0 last:pb-0"><div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent text-accent-foreground"><FileText className="size-4" /></div><div className="min-w-0 flex-1"><div className="flex flex-wrap items-center gap-2"><h3 className="truncate text-sm font-semibold">{post.title}</h3><span className="rounded-full bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">{post.platform}</span><span className="rounded-full border border-border px-2 py-0.5 text-[11px] text-muted-foreground">{post.status}</span></div><p className="mt-1 text-sm leading-6 text-muted-foreground">{post.body}</p></div><button onClick={() => dispatch(deletePost(post.id))} aria-label={`Delete ${post.title}`} className="rounded-md p-2 text-muted-foreground hover:bg-destructive/10 hover:text-destructive"><Trash2 className="size-4" /></button></article>)}</div> }
export function StateCount() { return <span>{useSelector((state: RootState) => state.posts.ids.length)}</span> }
