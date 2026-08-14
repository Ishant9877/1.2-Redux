import { configureStore } from '@reduxjs/toolkit'
import postsReducer from './slices/postsSlice'
import platformReducer from './slices/platformSlice'

export const store = configureStore({ reducer: { posts: postsReducer, platform: platformReducer } })
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export type Post = RootState['posts']['entities'][string]
export type PlatformState = RootState['platform']

export const selectPosts = (state: RootState) => state.posts.ids.map((id) => state.posts.entities[id]).filter(Boolean) as NonNullable<Post>[]
export const selectPostCount = (state: RootState) => state.posts.ids.length

export default store
