'use client'
import { useSelector } from 'react-redux'
import type { RootState } from '@/lib/store'
export function StateViewer() { const state = useSelector((root: RootState) => root); return <pre className="overflow-x-auto rounded-xl bg-slate-950 p-4 text-xs leading-6 text-slate-300">{JSON.stringify(state, null, 2)}</pre> }
