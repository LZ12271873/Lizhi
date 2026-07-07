import { createLogger } from '@/core/logger'

const log = createLogger('ScaleAdapter')

const DESIGN_WIDTH = 1920
const DESIGN_HEIGHT = 1080

export class ScaleAdapter {
  private el: HTMLElement | null = null
  private enabled = false
  private resizeHandler: (() => void) | null = null

  /** 挂载到指定元素并启用缩放 */
  mount(el: HTMLElement): void {
    this.el = el
    this.enable()
  }

  /** 启用自适应 */
  enable(): void {
    if (this.enabled || !this.el) return
    this.enabled = true

    this.resizeHandler = () => this.scale()
    window.addEventListener('resize', this.resizeHandler)
    this.scale()
    log.info('屏幕自适应已启用')
  }

  /** 禁用自适应 */
  disable(): void {
    if (!this.enabled) return
    this.enabled = false

    if (this.resizeHandler) {
      window.removeEventListener('resize', this.resizeHandler)
      this.resizeHandler = null
    }

    if (this.el) {
      this.el.style.transform = ''
      this.el.style.transformOrigin = ''
    }

    log.info('屏幕自适应已禁用')
  }

  /** 销毁实例 */
  destroy(): void {
    this.disable()
    this.el = null
  }

  private scale(): void {
    if (!this.el) return

    const scaleX = window.innerWidth / DESIGN_WIDTH
    const scaleY = window.innerHeight / DESIGN_HEIGHT
    const scale = Math.min(scaleX, scaleY)

    this.el.style.width = `${DESIGN_WIDTH}px`
    this.el.style.height = `${DESIGN_HEIGHT}px`
    this.el.style.transform = `scale(${scale})`
    this.el.style.transformOrigin = 'left top'

    // 居中偏移
    const offsetX = (window.innerWidth - DESIGN_WIDTH * scale) / 2
    const offsetY = (window.innerHeight - DESIGN_HEIGHT * scale) / 2
    this.el.style.marginLeft = `${offsetX}px`
    this.el.style.marginTop = `${offsetY}px`
  }
}
