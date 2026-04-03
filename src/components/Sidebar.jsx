import { useState } from 'react'
import { useWorkspace } from '../context/WorkspaceContext'

// 图标组件
const Icons = {
  ChevronDown: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
    </svg>
  ),
  Plus: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
    </svg>
  ),
  Users: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
    </svg>
  ),
  Link: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
    </svg>
  ),
  Settings: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Database: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    </svg>
  ),
  Cloud: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  ),
  Rocket: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
    </svg>
  ),
  Book: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
    </svg>
  ),
  Gift: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
    </svg>
  ),
  User: () => (
    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  ),
  Check: () => (
    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
    </svg>
  )
}

function Sidebar() {
  const {
    currentWorkspace,
    workspaceList,
    switchWorkspace,
    openCreateModal,
    formatStorage,
    formatCDN
  } = useWorkspace()

  const [isWorkspaceDropdownOpen, setIsWorkspaceDropdownOpen] = useState(false)

  // 提取用户名（从 workspace 名称）
  const getUserName = (name) => {
    const match = name.match(/^(\w+)/)
    return match ? match[1] : name.split(' ')[0]
  }

  // 菜单项
  const menuItems = [
    { icon: Icons.Users, label: 'Members', value: currentWorkspace?.members || 1 },
    { icon: Icons.Link, label: 'Copy invite link', action: () => {
      navigator.clipboard.writeText(`https://lottiefiles.com/invite/${currentWorkspace?.id}`)
      alert('邀请链接已复制到剪贴板！')
    }},
    { icon: Icons.Settings, label: 'Workspace settings', action: () => alert('功能开发中') },
    {
      icon: Icons.Database,
      label: 'Storage',
      value: `${formatStorage(currentWorkspace?.storageUsed || 0)} / ${currentWorkspace?.storageMax || 200} MB`,
      showProgress: true,
      progress: ((currentWorkspace?.storageUsed || 0) / (currentWorkspace?.storageMax || 200)) * 100
    },
    {
      icon: Icons.Cloud,
      label: 'CDN usage',
      value: `${formatCDN(currentWorkspace?.cdnUsed || 0)} / ${currentWorkspace?.cdnMax || 100} GB`,
      showProgress: true,
      progress: ((currentWorkspace?.cdnUsed || 0) / (currentWorkspace?.cdnMax || 100)) * 100
    }
  ]

  return (
    <aside className="w-[260px] bg-sidebar text-white flex flex-col h-screen shrink-0">
      {/* Workspace 选择器 */}
      <div className="p-4 border-b border-white/10">
        <button
          onClick={() => setIsWorkspaceDropdownOpen(!isWorkspaceDropdownOpen)}
          className="w-full flex items-center justify-between p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold">
              {currentWorkspace?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="text-left">
              <div className="font-medium text-sm truncate max-w-[140px]">
                {currentWorkspace?.name}
              </div>
              <div className="text-xs text-white/50">{currentWorkspace?.plan}</div>
            </div>
          </div>
          <Icons.ChevronDown />
        </button>

        {/* Workspace 下拉列表 */}
        {isWorkspaceDropdownOpen && (
          <div className="mt-2 bg-white/10 rounded-lg overflow-hidden">
            {workspaceList.map((ws) => (
              <button
                key={ws.id}
                onClick={() => {
                  switchWorkspace(ws.id)
                  setIsWorkspaceDropdownOpen(false)
                }}
                className={`w-full flex items-center gap-3 p-3 hover:bg-white/10 transition-colors ${
                  ws.id === currentWorkspace?.id ? 'bg-white/5' : ''
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-xs font-bold">
                  {ws.name.charAt(0).toUpperCase()}
                </div>
                <span className="text-sm truncate flex-1 text-left">{ws.name}</span>
                {ws.id === currentWorkspace?.id && (
                  <Icons.Check />
                )}
              </button>
            ))}

            {/* 创建新 workspace */}
            <button
              onClick={() => {
                openCreateModal()
                setIsWorkspaceDropdownOpen(false)
              }}
              className="w-full flex items-center gap-3 p-3 hover:bg-white/10 transition-colors border-t border-white/10"
            >
              <div className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center">
                <Icons.Plus />
              </div>
              <span className="text-sm text-cyan-400">Create workspace</span>
            </button>
          </div>
        )}
      </div>

      {/* 创建 workspace 按钮 */}
      {!isWorkspaceDropdownOpen && (
        <div className="px-4 py-3">
          <button
            onClick={openCreateModal}
            className="w-full flex items-center justify-center gap-2 py-2 px-4 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 rounded-lg transition-colors text-sm font-medium"
          >
            <Icons.Plus />
            Create workspace
          </button>
        </div>
      )}

      {/* 菜单项 */}
      <nav className="flex-1 overflow-auto px-2 py-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => item.action?.()}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebarHover transition-colors text-left"
          >
            <item.icon />
            <div className="flex-1">
              <div className="text-sm">{item.label}</div>
              {item.value && (
                <div className="text-xs text-white/50 mt-0.5">{item.value}</div>
              )}
            </div>
          </button>
        ))}
      </nav>

      {/* 底部区域 */}
      <div className="border-t border-white/10 p-4 space-y-2">
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 transition-colors">
          <Icons.Rocket />
          <span className="text-sm font-medium">Upgrade now</span>
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebarHover transition-colors">
          <Icons.Book />
          <span className="text-sm">Learn</span>
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebarHover transition-colors">
          <Icons.Gift />
          <span className="text-sm">Refer & earn</span>
        </button>

        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebarHover transition-colors">
          <Icons.User />
          <span className="text-sm">Profile</span>
        </button>
      </div>
    </aside>
  )
}

export default Sidebar
