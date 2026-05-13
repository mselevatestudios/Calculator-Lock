import { useEffect, useRef, useState } from 'react'

const interactiveSelector = 'a, button, input, textarea, select, summary, label, [role="button"]'

export function InteractiveCursor() {
  const dotRef = useRef<HTMLDivElement | null>(null)
  const ringRef = useRef<HTMLDivElement | null>(null)
  const frameRef = useRef<number | null>(null)
  const isVisibleRef = useRef(false)
  const targetRef = useRef({ x: 0, y: 0 })
  const currentRef = useRef({ x: 0, y: 0 })
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [active, setActive] = useState(false)
  const [pressed, setPressed] = useState(false)

  useEffect(() => {
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    const updateEnabledState = () => {
      setEnabled(finePointer.matches && !reducedMotion.matches)
    }

    updateEnabledState()
    finePointer.addEventListener('change', updateEnabledState)
    reducedMotion.addEventListener('change', updateEnabledState)

    return () => {
      finePointer.removeEventListener('change', updateEnabledState)
      reducedMotion.removeEventListener('change', updateEnabledState)
    }
  }, [])

  useEffect(() => {
    isVisibleRef.current = visible
  }, [visible])

  useEffect(() => {
    if (!enabled) {
      isVisibleRef.current = false
      return
    }

    const updateCursorPosition = (event: globalThis.MouseEvent) => {
      targetRef.current = { x: event.clientX, y: event.clientY }

      if (!isVisibleRef.current) {
        currentRef.current = { x: event.clientX, y: event.clientY }
      }

      setVisible(true)
    }

    const updateInteractiveState = (target: EventTarget | null) => {
      if (!(target instanceof Element)) {
        setActive(false)
        return
      }

      setActive(Boolean(target.closest(interactiveSelector)))
    }

    const handleWindowLeave = () => {
      setVisible(false)
      setActive(false)
      setPressed(false)
    }

    const handleMouseOver = (event: globalThis.MouseEvent) => {
      updateInteractiveState(event.target)
    }

    const handleMouseDown = () => {
      setPressed(true)
    }

    const handleMouseUp = () => {
      setPressed(false)
    }

    const handleWindowOut = (event: globalThis.MouseEvent) => {
      if (!event.relatedTarget) {
        handleWindowLeave()
      }
    }

    const animate = () => {
      const dot = dotRef.current
      const ring = ringRef.current

      if (dot && ring) {
        currentRef.current.x += (targetRef.current.x - currentRef.current.x) * 0.32
        currentRef.current.y += (targetRef.current.y - currentRef.current.y) * 0.32

        const transform = `translate3d(${currentRef.current.x}px, ${currentRef.current.y}px, 0) translate(-50%, -50%)`
        dot.style.transform = transform
        ring.style.transform = transform
      }

      frameRef.current = window.requestAnimationFrame(animate)
    }

    frameRef.current = window.requestAnimationFrame(animate)
    window.addEventListener('mousemove', updateCursorPosition)
    window.addEventListener('mouseover', handleMouseOver)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)
    window.addEventListener('mouseout', handleWindowOut)
    window.addEventListener('blur', handleWindowLeave)

    return () => {
      if (frameRef.current !== null) {
        window.cancelAnimationFrame(frameRef.current)
      }

      window.removeEventListener('mousemove', updateCursorPosition)
      window.removeEventListener('mouseover', handleMouseOver)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      window.removeEventListener('mouseout', handleWindowOut)
      window.removeEventListener('blur', handleWindowLeave)
    }
  }, [enabled])

  if (!enabled) {
    return null
  }

  return (
    <>
      <div
        ref={ringRef}
        aria-hidden="true"
        className={`interactive-cursor interactive-cursor-ring ${visible ? 'is-visible' : ''} ${
          active ? 'is-active' : ''
        } ${pressed ? 'is-pressed' : ''}`}
      />
      <div
        ref={dotRef}
        aria-hidden="true"
        className={`interactive-cursor interactive-cursor-dot ${visible ? 'is-visible' : ''} ${
          active ? 'is-active' : ''
        } ${pressed ? 'is-pressed' : ''}`}
      />
    </>
  )
}
