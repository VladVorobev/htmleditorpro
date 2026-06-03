import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { ChatMessage } from '../types/project'
import { getEditorSelectedText } from '../lib/editorBridge'
import { now, uid } from '../lib/projectUtils'
import { aiChat } from '../services/ai'
import { useProjectStore } from './projectStore'

export const AI_MODEL_DEFAULT = 'gemini-2.5-flash'

/** Модели с OpenAI-совместимым API (маршрутизация на сервере в server/index.mjs). */
export const AI_MODEL_OPTIONS = [
  { value: 'llama-3.3-70b-versatile', label: 'Groq · Llama 3.3 70B' },
  { value: 'deepseek-chat', label: 'DeepSeek Chat' },
  { value: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash' },
  { value: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro' },
  { value: 'gemini-2.0-flash', label: 'Gemini 2.0 Flash' },
  { value: 'gpt-4.1-mini', label: 'GPT-4.1 mini' },
  { value: 'gpt-4.1', label: 'GPT-4.1' },
] as const

type AiAssistantState = {
  isOpen: boolean
  chat: ChatMessage[]
  inputDraft: string
  isSending: boolean
  includeCurrentFile: boolean
  includeSelection: boolean
  aiModel: string
}

type AiAssistantActions = {
  open: () => void
  close: () => void
  setInputDraft: (s: string) => void
  setIncludeCurrentFile: (v: boolean) => void
  setIncludeSelection: (v: boolean) => void
  setAiModel: (m: string) => void
  initWelcome: () => void
  clearChat: () => void
  sendPrompt: () => Promise<void>
  applyLastAssistantToCurrentFile: () => void
}

const WELCOME_TEXT =
  'AI Studio работает через защищённый сервер: ключи хранятся только на backend. Выберите модель и пишите запросы — генерация кода, рефакторинг, объяснения. Прикрепляйте файл и выделение из редактора при необходимости.'

export const useAiAssistantStore = create<AiAssistantState & AiAssistantActions>()(
  persist(
    (set, get) => ({
      isOpen: false,
      chat: [],
      inputDraft: '',
      isSending: false,
      includeCurrentFile: true,
      includeSelection: false,
      aiModel: AI_MODEL_DEFAULT,

      open: () => {
        if (get().chat.length === 0) get().initWelcome()
        set({ isOpen: true })
      },
      close: () => set({ isOpen: false }),
      setInputDraft: (inputDraft) => set({ inputDraft }),
      setIncludeCurrentFile: (includeCurrentFile) => set({ includeCurrentFile }),
      setIncludeSelection: (includeSelection) => set({ includeSelection }),
      setAiModel: (aiModel) => set({ aiModel }),

      initWelcome: () =>
        set({
          chat: [
            {
              id: uid(),
              role: 'system',
              text: WELCOME_TEXT,
              createdAt: now(),
            },
          ],
          inputDraft: '',
        }),

      clearChat: () => get().initWelcome(),

      sendPrompt: async () => {
        const text = get().inputDraft.trim()
        if (!text || get().isSending) return

        const { includeCurrentFile, includeSelection, chat, aiModel } = get()
        const { currentFileId, nodes } = useProjectStore.getState()
        const currentNode = nodes.find((n) => n.id === currentFileId) ?? null
        const file =
          currentNode?.kind === 'file' && currentNode.fileType !== 'image' ? currentNode : null

        const userMsg: ChatMessage = {
          id: uid(),
          role: 'user',
          text,
          createdAt: now(),
        }
        set({
          chat: [...chat, userMsg],
          inputDraft: '',
          isSending: true,
        })

        let apiUser = `Task: ${text}\n`
        if (includeCurrentFile && file) {
          apiUser += `\nCurrent file: ${file.name}\nFile type: ${file.fileType ?? 'unknown'}\nCurrent content:\n${file.content ?? ''}\n`
        }
        if (includeSelection) {
          const sel = getEditorSelectedText().trim()
          if (sel) {
            apiUser += `\nSelected code from editor:\n${sel}\n`
          }
        }

        const sys = `You are a senior assistant embedded in a browser-based IDE for HTML, CSS, and JavaScript.
Capabilities expected from you: generate new code, refactor, fix bugs, explain code and concepts, suggest improvements.
Rules:
- Be concise and practical; prefer working code over long theory.
- When you output code, use fenced markdown blocks with language tags when helpful.
- If multiple files are implied, label sections clearly (e.g. "index.html:", "style.css:").
- If the user writes in Russian, reply in Russian unless they ask otherwise.`

        try {
          const isDeepseek = aiModel === 'deepseek-chat' || aiModel.toLowerCase().startsWith('deepseek')
          const res = await aiChat(
            [
              { role: 'system', content: sys },
              { role: 'user', content: apiUser },
            ],
            isDeepseek
              ? { model: aiModel, temperature: 0.7, max_tokens: 4096 }
              : { model: aiModel, temperature: 0.2 },
          )
          
          let responseText = res.ok ? res.text : `Ошибка: ${res.text}`
          
          // Handle specific API errors with user-friendly messages
          if (!res.ok && res.status) {
            if (res.status === 402 && aiModel.toLowerCase().startsWith('deepseek')) {
              responseText = '⚠️ На балансе API DeepSeek закончились средства. Пожалуйста, используйте модель Gemini или Groq'
            } else if (res.status === 403 && aiModel.includes('llama') && aiModel.includes('groq')) {
              responseText = '⚠️ Доступ к Groq заблокирован. Попробуйте сменить локацию VPN или используйте Gemini'
            }
          }
          
          const assistantMsg: ChatMessage = {
            id: uid(),
            role: 'assistant',
            text: responseText,
            createdAt: now(),
          }
          set((s) => ({ chat: [...s.chat, assistantMsg], isSending: false }))
        } catch (e) {
          const err: ChatMessage = {
            id: uid(),
            role: 'assistant',
            text: `Ошибка: ${e instanceof Error ? e.message : String(e)}`,
            createdAt: now(),
          }
          set((s) => ({ chat: [...s.chat, err], isSending: false }))
        }
      },

      applyLastAssistantToCurrentFile: () => {
        const { chat } = get()
        const last = [...chat].reverse().find((m) => m.role === 'assistant')
        const { currentFileId, nodes } = useProjectStore.getState()
        const currentNode = nodes.find((n) => n.id === currentFileId) ?? null
        if (!last || !currentNode || currentNode.kind !== 'file') return
        if (currentNode.fileType === 'image') return
        const ok = window.confirm('Заменить содержимое текущего файла последним ответом AI?')
        if (!ok) return
        useProjectStore.setState({
          nodes: nodes.map((n) =>
            n.id === currentNode.id ? { ...n, content: last.text, updatedAt: now() } : n,
          ),
        })
      },
    }),
    {
      name: 'html-editor-pro:ai-studio',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ aiModel: state.aiModel }),
    },
  ),
)
