import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type Post = { id: string; title: string; body: string; platform: string; status: 'published' | 'draft' }

type PostsState = { ids: string[]; entities: Record<string, Post> }
const starter: Post[] = [
  { id: 'post-1', title: 'Welcome to normalized state', body: 'One source of truth makes updates predictable.', platform: 'Blog', status: 'published' },
  { id: 'post-2', title: 'Redux Toolkit in practice', body: 'Slices keep reducers and actions together.', platform: 'LinkedIn', status: 'draft' },
  { id: 'post-3', title: 'Ship with confidence', body: 'Small, focused state updates scale with your app.', platform: 'Twitter', status: 'published' },
]
const initialState: PostsState = { ids: starter.map((post) => post.id), entities: Object.fromEntries(starter.map((post) => [post.id, post])) }

const postsSlice = createSlice({
  name: 'posts', initialState,
  reducers: {
    addPost: (state, action: PayloadAction<Omit<Post, 'id'>>) => { const id = `post-${Date.now()}`; state.ids.unshift(id); state.entities[id] = { ...action.payload, id } },
    updatePost: (state, action: PayloadAction<Post>) => { if (state.entities[action.payload.id]) state.entities[action.payload.id] = action.payload },
    deletePost: (state, action: PayloadAction<string>) => { state.ids = state.ids.filter((id) => id !== action.payload); delete state.entities[action.payload] },
  },
})
export const { addPost, updatePost, deletePost } = postsSlice.actions
export default postsSlice.reducer
