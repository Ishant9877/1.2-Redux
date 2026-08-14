import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
export type PlatformState = { name: string; connected: boolean; autoPublish: boolean; notifications: boolean; syncStatus: 'Synced' | 'Pending' }
const initialState: PlatformState = { name: 'Content Hub', connected: true, autoPublish: false, notifications: true, syncStatus: 'Synced' }
const platformSlice = createSlice({ name: 'platform', initialState, reducers: {
  toggleSetting: (state, action: PayloadAction<'autoPublish' | 'notifications' | 'connected'>) => { state[action.payload] = !state[action.payload]; state.syncStatus = 'Pending' },
  setName: (state, action: PayloadAction<string>) => { state.name = action.payload; state.syncStatus = 'Pending' },
  sync: (state) => { state.syncStatus = 'Synced' },
} })
export const { toggleSetting, setName, sync } = platformSlice.actions
export default platformSlice.reducer
