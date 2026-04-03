import { createContext, useContext, useReducer, useEffect } from 'react'

const STORAGE_KEY = 'lottie_workspace_data'

// 初始默认 workspace
const defaultWorkspace = {
  id: 'ws_1',
  name: "chengyq's Workspace",
  plan: 'Starter Plan',
  storageUsed: 0,
  storageMax: 200, // MB
  cdnUsed: 0,
  cdnMax: 100, // GB
  members: 1,
  createdAt: new Date().toISOString()
}

// 初始状态
const initialState = {
  workspaces: {
    [defaultWorkspace.id]: defaultWorkspace
  },
  currentWorkspaceId: defaultWorkspace.id,
  isCreateModalOpen: false,
  isPreviewModalOpen: false,
  previewAnimationUrl: null,
  previewAnimationData: null
}

// 从 localStorage 加载数据
function loadFromStorage() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      const parsed = JSON.parse(stored)
      return {
        ...initialState,
        ...parsed
      }
    }
  } catch (error) {
    console.error('Failed to load from localStorage:', error)
  }
  return initialState
}

// 保存到 localStorage
function saveToStorage(state) {
  try {
    const { workspaces, currentWorkspaceId } = state
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ workspaces, currentWorkspaceId }))
  } catch (error) {
    console.error('Failed to save to localStorage:', error)
  }
}

// Action types
const ACTIONS = {
  // Workspace 相关
  CREATE_WORKSPACE: 'CREATE_WORKSPACE',
  SWITCH_WORKSPACE: 'SWITCH_WORKSPACE',
  UPDATE_WORKSPACE: 'UPDATE_WORKSPACE',

  // 模态框相关
  OPEN_CREATE_MODAL: 'OPEN_CREATE_MODAL',
  CLOSE_CREATE_MODAL: 'CLOSE_CREATE_MODAL',
  OPEN_PREVIEW_MODAL: 'OPEN_PREVIEW_MODAL',
  CLOSE_PREVIEW_MODAL: 'CLOSE_PREVIEW_MODAL',

  // 动画预览
  SET_PREVIEW_URL: 'SET_PREVIEW_URL',
  SET_PREVIEW_DATA: 'SET_PREVIEW_DATA'
}

// Reducer
function workspaceReducer(state, action) {
  switch (action.type) {
    case ACTIONS.CREATE_WORKSPACE: {
      const { name } = action.payload
      const id = `ws_${Date.now()}`
      const newWorkspace = {
        id,
        name,
        plan: 'Starter Plan',
        storageUsed: 0,
        storageMax: 200,
        cdnUsed: 0,
        cdnMax: 100,
        members: 1,
        createdAt: new Date().toISOString()
      }
      return {
        ...state,
        workspaces: {
          ...state.workspaces,
          [id]: newWorkspace
        },
        currentWorkspaceId: id,
        isCreateModalOpen: false
      }
    }

    case ACTIONS.SWITCH_WORKSPACE: {
      const { id } = action.payload
      if (!state.workspaces[id]) return state
      return {
        ...state,
        currentWorkspaceId: id
      }
    }

    case ACTIONS.UPDATE_WORKSPACE: {
      const { id, updates } = action.payload
      if (!state.workspaces[id]) return state
      return {
        ...state,
        workspaces: {
          ...state.workspaces,
          [id]: {
            ...state.workspaces[id],
            ...updates
          }
        }
      }
    }

    case ACTIONS.OPEN_CREATE_MODAL:
      return {
        ...state,
        isCreateModalOpen: true
      }

    case ACTIONS.CLOSE_CREATE_MODAL:
      return {
        ...state,
        isCreateModalOpen: false
      }

    case ACTIONS.OPEN_PREVIEW_MODAL:
      return {
        ...state,
        isPreviewModalOpen: true
      }

    case ACTIONS.CLOSE_PREVIEW_MODAL:
      return {
        ...state,
        isPreviewModalOpen: false,
        previewAnimationUrl: null,
        previewAnimationData: null
      }

    case ACTIONS.SET_PREVIEW_URL:
      return {
        ...state,
        previewAnimationUrl: action.payload.url,
        previewAnimationData: null,
        isPreviewModalOpen: true
      }

    case ACTIONS.SET_PREVIEW_DATA:
      return {
        ...state,
        previewAnimationData: action.payload.data,
        previewAnimationUrl: null,
        isPreviewModalOpen: true
      }

    default:
      return state
  }
}

// Context
const WorkspaceContext = createContext(null)

// Provider
export function WorkspaceProvider({ children }) {
  const [state, dispatch] = useReducer(workspaceReducer, null, loadFromStorage)

  // 自动保存到 localStorage
  useEffect(() => {
    saveToStorage(state)
  }, [state.workspaces, state.currentWorkspaceId])

  // 获取当前 workspace
  const currentWorkspace = state.workspaces[state.currentWorkspaceId]

  // 获取所有 workspace 列表
  const workspaceList = Object.values(state.workspaces)

  // 检查名称是否重复
  const isNameDuplicate = (name) => {
    return Object.values(state.workspaces).some(
      ws => ws.name.toLowerCase() === name.toLowerCase()
    )
  }

  // 格式化存储大小
  const formatStorage = (mb) => {
    if (mb === 0) return '0 Bytes'
    if (mb < 1) return `${(mb * 1024).toFixed(0)} KB`
    return `${mb} MB`
  }

  // 格式化 CDN 大小
  const formatCDN = (gb) => {
    if (gb === 0) return '0 GB'
    return `${gb} GB`
  }

  const value = {
    state,
    dispatch,
    currentWorkspace,
    workspaceList,
    isNameDuplicate,
    formatStorage,
    formatCDN,
    // 便捷方法
    createWorkspace: (name) => dispatch({ type: ACTIONS.CREATE_WORKSPACE, payload: { name } }),
    switchWorkspace: (id) => dispatch({ type: ACTIONS.SWITCH_WORKSPACE, payload: { id } }),
    openCreateModal: () => dispatch({ type: ACTIONS.OPEN_CREATE_MODAL }),
    closeCreateModal: () => dispatch({ type: ACTIONS.CLOSE_CREATE_MODAL }),
    openPreviewModal: () => dispatch({ type: ACTIONS.OPEN_PREVIEW_MODAL }),
    closePreviewModal: () => dispatch({ type: ACTIONS.CLOSE_PREVIEW_MODAL }),
    setPreviewUrl: (url) => dispatch({ type: ACTIONS.SET_PREVIEW_URL, payload: { url } }),
    setPreviewData: (data) => dispatch({ type: ACTIONS.SET_PREVIEW_DATA, payload: { data } })
  }

  return (
    <WorkspaceContext.Provider value={value}>
      {children}
    </WorkspaceContext.Provider>
  )
}

// Hook
export function useWorkspace() {
  const context = useContext(WorkspaceContext)
  if (!context) {
    throw new Error('useWorkspace must be used within a WorkspaceProvider')
  }
  return context
}

export { ACTIONS }
