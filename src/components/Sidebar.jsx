import { useState } from 'react'
import { useWorkspace } from '../context/WorkspaceContext'
import { cn } from '../lib/utils'
import { Button } from './ui/button'
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Plus,
  Users,
  Link,
  Settings,
  Database,
  Cloud,
  Rocket,
  Book,
  Gift,
  User,
  Check
} from 'lucide-react'

function Sidebar() {
  const {
    currentWorkspace,
    workspaceList,
    switchWorkspace,
    openCreateModal,
    formatStorage,
    formatCDN
  } = useWorkspace()

  const [isCollapsed, setIsCollapsed] = useState(false)
  const [isWorkspaceDropdownOpen, setIsWorkspaceDropdownOpen] = useState(false)

  // 菜单项
  const menuItems = [
    { icon: Users, label: 'Members', value: currentWorkspace?.members || 1 },
    { icon: Link, label: 'Copy invite link', action: () => {
      navigator.clipboard.writeText(`https://lottiefiles.com/invite/${currentWorkspace?.id}`)
      alert('邀请链接已复制到剪贴板！')
    }},
    { icon: Settings, label: 'Workspace settings', action: () => alert('功能开发中') },
    {
      icon: Database,
      label: 'Storage',
      value: `${formatStorage(currentWorkspace?.storageUsed || 0)} / ${currentWorkspace?.storageMax || 200} MB`,
      showProgress: true,
      progress: ((currentWorkspace?.storageUsed || 0) / (currentWorkspace?.storageMax || 200)) * 100
    },
    {
      icon: Cloud,
      label: 'CDN usage',
      value: `${formatCDN(currentWorkspace?.cdnUsed || 0)} / ${currentWorkspace?.cdnMax || 100} GB`,
      showProgress: true,
      progress: ((currentWorkspace?.cdnUsed || 0) / (currentWorkspace?.cdnMax || 100)) * 100
    }
  ]

  return (
    <aside className={cn(
      "bg-sidebar text-white flex flex-col h-screen shrink-0 relative",
      isCollapsed ? "w-[72px]" : "w-[260px]"
    )}>
      {/* Workspace 选择器 */}
      <div className="p-4 border-b border-white/10">
        <button
          onClick={() => setIsWorkspaceDropdownOpen(!isWorkspaceDropdownOpen)}
          className={cn(
            "flex items-center p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors",
            isCollapsed ? "justify-center w-full" : "justify-between w-full"
          )}
        >
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-sm font-bold shrink-0">
              {currentWorkspace?.name?.charAt(0).toUpperCase()}
            </div>
            <div className={cn(
              "text-left overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]",
              isCollapsed ? "w-0 opacity-0" : "w-auto opacity-100"
            )}>
              <div className="font-medium text-sm truncate max-w-[140px]">
                {currentWorkspace?.name}
              </div>
              <div className="text-xs text-white/50">{currentWorkspace?.plan}</div>
            </div>
          </div>
          {!isCollapsed && (
            <ChevronDown className={cn(
              "w-4 h-4 transition-transform duration-300",
              isCollapsed && "rotate-180"
            )} />
          )}
        </button>

        {/* Workspace 下拉列表 */}
        {!isCollapsed && isWorkspaceDropdownOpen && (
          <div className="mt-2 bg-white/10 rounded-lg overflow-hidden">
            {workspaceList.map((ws) => (
              <button
                key={ws.id}
                onClick={() => {
                  switchWorkspace(ws.id)
                  setIsWorkspaceDropdownOpen(false)
                }}
                className={cn(
                  "w-full flex items-center gap-3 p-3 hover:bg-white/10 transition-colors",
                  ws.id === currentWorkspace?.id ? 'bg-white/5' : ''
                )}
              >
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-xs font-bold shrink-0">
                  {ws.name.charAt(0).toUpperCase()}
                </div>
                {!isCollapsed && (
                  <span className="text-sm truncate flex-1 text-left">{ws.name}</span>
                )}
                {!isCollapsed && ws.id === currentWorkspace?.id && (
                  <Check className="w-4 h-4" />
                )}
              </button>
            ))}

            {/* 创建新 workspace */}
            <button
              onClick={() => {
                openCreateModal()
                setIsWorkspaceDropdownOpen(false)
              }}
              className="w-full flex items-center gap-3 p-3 hover:bg-primary/20 transition-colors border-t border-white/10"
            >
              <div className={cn(
                "w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center",
                isCollapsed ? "mx-auto" : ""
              )}>
                <Plus className="w-4 h-4 text-primary" />
              </div>
              {!isCollapsed && (
                <span className="text-sm text-primary font-medium">Create workspace</span>
              )}
            </button>
          </div>
        )}
      </div>

      {/* 创建 workspace 按钮 */}
      {!isCollapsed && !isWorkspaceDropdownOpen && (
        <div className="px-4 py-3">
          <Button
            onClick={openCreateModal}
            className="w-full bg-primary/10 hover:bg-primary/20 border border-primary/20 hover:border-primary/30"
            variant="ghost"
            size="sm"
          >
            <Plus className="w-4 h-4 mr-2 text-primary" />
            <span className="text-primary">Create workspace</span>
          </Button>
        </div>
      )}

      {/* 菜单项 */}
      <nav className="flex-1 overflow-auto px-2 py-2">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => item.action?.()}
            className={cn(
              "flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebarHover text-left overflow-hidden",
              isCollapsed ? "justify-center" : "w-full"
            )}
          >
            <item.icon className="w-5 h-5 shrink-0 transition-transform duration-300" />
            {!isCollapsed && (
              <div className="flex-1 transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)]">
                <div className="text-sm">{item.label}</div>
                {item.value && (
                  <div className="text-xs text-white/50 mt-0.5">{item.value}</div>
                )}
              </div>
            )}
          </button>
        ))}
      </nav>

      {/* 底部区域 */}
      <div className="mt-auto border-t border-white/10">
        {/* 其他按钮 - 收缩时只显示图标 */}
        <div className={isCollapsed ? "p-2 space-y-1" : "p-4 space-y-2"}>
          <button className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg bg-gradient-to-r from-cyan-500/20 to-blue-500/20 hover:from-cyan-500/30 hover:to-blue-500/30 transition-colors",
            isCollapsed ? "justify-center w-full" : "w-full"
          )}>
            <Rocket className="w-5 h-5" />
            {!isCollapsed && <span className="text-sm font-medium">Upgrade now</span>}
          </button>

          <button className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebarHover transition-colors",
            isCollapsed ? "justify-center w-full" : "w-full"
          )}>
            <Book className="w-5 h-5" />
            {!isCollapsed && <span className="text-sm">Learn</span>}
          </button>

          <button className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebarHover transition-colors",
            isCollapsed ? "justify-center w-full" : "w-full"
          )}>
            <Gift className="w-5 h-5" />
            {!isCollapsed && <span className="text-sm">Refer & earn</span>}
          </button>

          <button className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-sidebarHover transition-colors",
            isCollapsed ? "justify-center w-full" : "w-full"
          )}>
            <User className="w-5 h-5" />
            {!isCollapsed && <span className="text-sm">Profile</span>}
          </button>
        </div>

        {/* 折叠按钮 - 固定在底部最下方 */}
        <div className={cn("border-t border-white/10", isCollapsed ? "p-2" : "p-4 pt-2")}>
          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="flex items-center justify-center w-full py-2.5 rounded-lg hover:bg-sidebarHover transition-colors"
          >
            {isCollapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <ChevronLeft className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </aside>
  )
}

export default Sidebar
