import { useRef } from 'react'
import { useWorkspace } from '../context/WorkspaceContext'
import ActionCard from './ActionCard'

function DashboardContent() {
  const { currentWorkspace, setPreviewUrl, setPreviewData } = useWorkspace()
  const fileInputRef = useRef(null)

  // 提取用户名
  const getUserName = (name) => {
    const match = name?.match(/^(\w+)/)
    return match ? match[1] : name?.split(' ')[0] || 'User'
  }

  const userName = getUserName(currentWorkspace?.name)

  // 操作卡片配置
  const actionCards = [
    {
      icon: 'create',
      title: 'Create animation with Lottie Creator',
      description: 'Start from scratch',
      onClick: () => alert('Lottie Creator 功能开发中')
    },
    {
      icon: 'upload',
      title: 'Upload files',
      description: 'PNG, JPEG, GIF, AI, AEP',
      onClick: () => fileInputRef.current?.click()
    },
    {
      icon: 'browse',
      title: 'Browse assets',
      description: 'Animation, Icons, Illustrations',
      onClick: () => alert('Browse assets 功能开发中')
    },
    {
      icon: 'convert',
      title: 'Convert to Lottie',
      description: 'SVG, Video',
      onClick: () => alert('Convert 功能开发中')
    },
    {
      icon: 'sample',
      title: 'Open sample animation',
      description: 'Sample Animation',
      onClick: () => {
        // 使用公开的 Lottie 示例动画
        setPreviewUrl('https://assets2.lottiefiles.com/packages/lf20_jbrw3hcz.json')
      }
    }
  ]

  // 处理文件上传
  const handleFileUpload = (event) => {
    const file = event.target.files?.[0]
    if (!file) return

    // 检查文件类型
    if (!file.name.endsWith('.json')) {
      alert('请上传 .json 格式的 Lottie 动画文件')
      return
    }

    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const jsonData = JSON.parse(e.target?.result)
        setPreviewData(jsonData)
      } catch (error) {
        alert('文件解析失败，请确保是有效的 Lottie JSON 文件')
      }
    }
    reader.readAsText(file)

    // 重置 input
    event.target.value = ''
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 隐藏的文件输入 */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".json"
        onChange={handleFileUpload}
        className="hidden"
      />

      {/* 顶部栏 */}
      <header className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-semibold text-gray-900">My Dashboard</h1>
          <div className="flex items-center gap-4">
            <select className="text-sm border border-gray-200 rounded-lg px-3 py-2 bg-white text-gray-600 focus:outline-none focus:ring-2 focus:ring-cyan-500">
              <option>Recently modified</option>
              <option>By me</option>
              <option>By everyone</option>
            </select>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <div className="px-8 py-6">
        {/* 欢迎区域 */}
        <div className="mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-2">
            Hi {userName} 👋
          </h2>
          <p className="text-gray-500">
            Get started by creating, uploading or opening an animation
          </p>
        </div>

        {/* 操作卡片 */}
        <div className="grid grid-cols-5 gap-4 mb-8">
          {actionCards.map((card, index) => (
            <ActionCard key={index} {...card} />
          ))}
        </div>

        {/* 横幅区域 */}
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-6 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold mb-2">Bring all your assets together</h3>
              <p className="text-white/80 text-sm">
                Centralize your animations, icons, and illustrations in one place
              </p>
            </div>
            <button className="bg-white text-cyan-600 px-5 py-2.5 rounded-lg font-medium hover:bg-white/90 transition-colors">
              Talk to an Expert
            </button>
          </div>
        </div>

        {/* 上传区域 */}
        <div className="bg-white rounded-xl border-2 border-dashed border-gray-200 p-8 mb-8">
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <h3 className="text-gray-700 font-medium mb-2">Upload your assets</h3>
            <p className="text-gray-500 text-sm mb-4">
              Drag and drop or click to upload your Lottie files
            </p>
            <button
              onClick={() => fileInputRef.current?.click()}
              className="text-cyan-600 hover:text-cyan-700 font-medium text-sm"
            >
              Browse files
            </button>
          </div>
        </div>

        {/* 工具链接区 */}
        <div className="flex items-center justify-between mb-8">
          <h3 className="text-lg font-semibold text-gray-900">Tools</h3>
          <a href="#" className="text-cyan-600 hover:text-cyan-700 text-sm font-medium">
            View all tools →
          </a>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {/* Adobe After Effects 卡片 */}
          <div className="bg-white rounded-xl p-5 border border-gray-100 hover:border-gray-200 transition-colors">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-purple-100 flex items-center justify-center shrink-0">
                <span className="text-2xl"> Ae</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Adobe After Effects</h4>
                <p className="text-sm text-gray-500">
                  Export Lottie animations directly from After Effects with our plugin
                </p>
              </div>
            </div>
          </div>

          {/* Developer Portal 卡片 */}
          <div className="bg-white rounded-xl p-5 border border-gray-100 hover:border-gray-200 transition-colors">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-lg bg-cyan-100 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>
              <div>
                <h4 className="font-medium text-gray-900 mb-1">Developer Portal</h4>
                <p className="text-sm text-gray-500">
                  Integrate Lottie animations into your apps and websites
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardContent
