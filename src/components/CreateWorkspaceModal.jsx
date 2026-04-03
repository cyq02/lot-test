import { useState, useEffect, useRef } from 'react'
import { useWorkspace } from '../context/WorkspaceContext'

function CreateWorkspaceModal() {
  const { state, closeCreateModal, createWorkspace, isNameDuplicate } = useWorkspace()
  const [name, setName] = useState('')
  const [error, setError] = useState('')
  const inputRef = useRef(null)

  const isOpen = state.isCreateModalOpen

  // 打开时聚焦输入框
  useEffect(() => {
    if (isOpen) {
      setName('')
      setError('')
      setTimeout(() => inputRef.current?.focus(), 100)
    }
  }, [isOpen])

  // 处理提交
  const handleSubmit = (e) => {
    e.preventDefault()

    const trimmedName = name.trim()

    if (!trimmedName) {
      setError('请输入空间名称')
      return
    }

    if (isNameDuplicate(trimmedName)) {
      setError('该名称已存在，请使用其他名称')
      return
    }

    createWorkspace(trimmedName)
  }

  // 处理关闭
  const handleClose = () => {
    closeCreateModal()
    setName('')
    setError('')
  }

  // 点击背景关闭
  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      handleClose()
    }
  }

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={handleBackdropClick}
    >
      <div className="bg-white rounded-2xl w-full max-w-md mx-4 shadow-xl">
        {/* 头部 */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">Create workspace</h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* 内容 */}
        <form onSubmit={handleSubmit} className="p-5">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Workspace name
            </label>
            <input
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setError('')
              }}
              placeholder="输入空间名称"
              className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 ${
                error ? 'border-red-300 bg-red-50' : 'border-gray-200'
              }`}
            />
            {error && (
              <p className="mt-2 text-sm text-red-500">{error}</p>
            )}
          </div>

          <p className="text-sm text-gray-500 mb-6">
            创建一个新的工作空间来组织你的动画和资源。每个工作空间都有独立的存储和 CDN 配额。
          </p>

          {/* 按钮 */}
          <div className="flex gap-3">
            <button
              type="button"
              onClick={handleClose}
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            >
              取消
            </button>
            <button
              type="submit"
              className="flex-1 px-4 py-2.5 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors font-medium"
            >
              创建
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateWorkspaceModal
