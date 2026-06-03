import { create } from 'zustand'

type ContactModalState = {
  open: boolean
  openContactModal: () => void
  closeContactModal: () => void
}

export const useContactModalStore = create<ContactModalState>((set) => ({
  open: false,
  openContactModal: () => set({ open: true }),
  closeContactModal: () => set({ open: false }),
}))
