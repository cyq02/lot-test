import { useEffect, useRef, useState } from 'react'
import lottie from 'lottie-web'
import { useWorkspace } from '../context/WorkspaceContext'
import { Button } from './ui/button'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog'
import { Play, Pause, Square } from 'lucide-react'

function AnimationPreviewModal() {
  const { state, closePreviewModal } = useWorkspace()
  const containerRef = useRef(null)
  const animationRef = useRef(null)

  const isOpen = state.isPreviewModalOpen
  const animationUrl = state.previewAnimationUrl
  const animationData = state.previewAnimationData

  const [isPlaying, setIsPlaying] = useState(true)
  const [isLoading, setIsLoading] = useState(true)

  // 加载动画
  useEffect(() => {
    if (!isOpen || !containerRef.current) return

    setIsLoading(true)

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
          setIsLoading(false)
        })
        .catch(error => {
          console.error('Failed to load animation:', error)
          if (containerRef.current) {
            containerRef.current.innerHTML = '<p class="text-red-500">动画加载失败</p>'
          }
          setIsLoading(false)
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
      setIsLoading(false)
    }

    setIsPlaying(true)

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

  // 播放控制
  const handlePause = () => {
    if (animationRef.current) {
      animationRef.current.pause()
      setIsPlaying(false)
    }
  }

  const handlePlay = () => {
    if (animationRef.current) {
      animationRef.current.play()
      setIsPlaying(true)
    }
  }

  const handleStop = () => {
    if (animationRef.current) {
      animationRef.current.stop()
      setIsPlaying(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <DialogContent className="max-w-2xl">
        <DialogHeader>
          <DialogTitle>
            {animationData ? '上传预览' : '示例动画'}
          </DialogTitle>
        </DialogHeader>

        {/* 动画容器 */}
        <div
          ref={containerRef}
          className="w-full h-80 bg-muted rounded-xl flex items-center justify-center"
        >
          {isLoading && <div className="text-muted-foreground">加载中...</div>}
        </div>

        {/* 控制按钮 */}
        <div className="flex items-center justify-center gap-4">
          <Button
            variant="outline"
            size="sm"
            onClick={handlePause}
            disabled={!isPlaying}
          >
            <Pause className="w-4 h-4 mr-2" />
            暂停
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handlePlay}
            disabled={isPlaying}
          >
            <Play className="w-4 h-4 mr-2" />
            播放
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={handleStop}
          >
            <Square className="w-4 h-4 mr-2" />
            停止
          </Button>
          <Button
            variant="default"
            size="sm"
            onClick={handleClose}
          >
            关闭
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default AnimationPreviewModal
