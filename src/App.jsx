import { WorkspaceProvider } from './context/WorkspaceContext'
import Sidebar from './components/Sidebar'
import DashboardContent from './components/DashboardContent'
import CreateWorkspaceModal from './components/CreateWorkspaceModal'
import AnimationPreviewModal from './components/AnimationPreviewModal'

function App() {
  return (
    <WorkspaceProvider>
      <div className="flex h-screen bg-background">
        {/* 左侧边栏 */}
        <Sidebar />

        {/* 右侧主内容区 */}
        <main className="flex-1 overflow-auto">
          <DashboardContent />
        </main>

        {/* 模态框 */}
        <CreateWorkspaceModal />
        <AnimationPreviewModal />
      </div>
    </WorkspaceProvider>
  )
}

export default App
