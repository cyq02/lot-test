import { useState, useEffect, useRef } from 'react'
import { useWorkspace } from '../context/WorkspaceContext'
import { Button } from './ui/button'
import { Input } from './ui/input'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from './ui/dialog'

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

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create workspace</DialogTitle>
          <DialogDescription>
            创建一个新的工作空间来组织你的动画和资源。每个工作空间都有独立的存储和 CDN 配额。
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-2">
              Workspace name
            </label>
            <Input
              ref={inputRef}
              type="text"
              value={name}
              onChange={(e) => {
                setName(e.target.value)
                setError('')
              }}
              placeholder="输入空间名称"
              className={error ? 'border-red-500' : ''}
            />
            {error && (
              <p className="mt-2 text-sm text-red-500">{error}</p>
            )}
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={handleClose}>
              取消
            </Button>
            <Button type="submit">
              创建
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}

export default CreateWorkspaceModal
