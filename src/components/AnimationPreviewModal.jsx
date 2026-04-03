import { useEffect, useRef } from 'react'
import lottie from 'lottie-web'
import { useWorkspace } from '../context/WorkspaceContext'

function AnimationPreviewModal() {
  const { state, closePreviewModal } = useWorkspace()
  const containerRef = useRef(null)
  const animationRef = useRef(null)

  const isOpen = state.isPreviewModalOpen
  const animationUrl = state.previewAnimationUrl
  const animationData = state.previewAnimationData

  // 加载动画
  useEffect(() => {
    if (!isOpen || !containerRef.current) return

    // 清理之前的动画
    if (animationRef.current) {
      animationRef.current.destroy()
      animationRef.current = null
    }

    // 如果有 URL，从 URL 加载
    if (animationUrl) {
      fetch(animationUrl)
        .then(response => response.json())
        .then(data => {
          animationRef.current = lottie.loadAnimation({
            container: containerRef.current,
            renderer: 'svg',
            loop: true,
            autoplay: true,
            animationData: data
          })
        })
        .catch(error => {
          console.error('Failed to load animation:', error)
          if (containerRef.current) {
            containerRef.current.innerHTML = '<p class="text-red-500">动画加载失败</p>'
          }
        })
    }
    // 如果有数据，直接使用
    else if (animationData) {
      animationRef.current = lottie.loadAnimation({
        container: containerRef.current,
        renderer: 'svg',
        loop: true,
        autoplay: true,
        animationData: animationData
      })
    }

    // 清理函数
    return () => {
      if (animationRef.current) {
        animationRef.current.destroy()
        animationRef.current = null
      }
    }
  }, [isOpen, animationUrl, animationData])

  // 处理关闭
  const handleClose = () => {
    if (animationRef.current) {
      animationRef.current.destroy()
      animationRef.current = null
    }
    closePreviewModal()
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
      <div className="bg-white rounded-2xl w-full max-w-2xl mx-4 shadow-xl">
        {/* 头部 */}
        <div className="flex items-center justify-between p-5 border-b border-gray-100">
          <h2 className="text-lg font-semibold text-gray-900">
            {animationData ? '上传预览' : '示例动画'}
          </h2>
          <button
            onClick={handleClose}
            className="w-8 h-8 rounded-lg hover:bg-gray-100 flex items-center justify-center transition-colors"
          >
            <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* 动画容器 */}
        <div className="p-5">
          <div
            ref={containerRef}
            className="w-full h-80 bg-gray-50 rounded-xl flex items-center justify-center"
          >
            {/* 动画将在这里渲染 */}
            <div className="text-gray-400">加载中...</div>
          </div>

          {/* 控制按钮 */}
          <div className="flex items-center justify-center gap-4 mt-4">
            <button
              onClick={() => {
                if (animationRef.current) {
                  animationRef.current.pause()
                }
              }}
              className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            >
              暂停
            </button>
            <button
              onClick={() => {
                if (animationRef.current) {
                  animationRef.current.play()
                }
              }}
              className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            >
              播放
            </button>
            <button
              onClick={() => {
                if (animationRef.current) {
                  animationRef.current.stop()
                }
              }}
              className="px-4 py-2 border border-gray-200 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors"
            >
              停止
            </button>
            <button
              onClick={handleClose}
              className="px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
            >
              关闭
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AnimationPreviewModal
