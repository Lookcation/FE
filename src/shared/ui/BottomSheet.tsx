import { useLayoutEffect, useRef, type KeyboardEvent, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import './BottomSheet.css'

type BottomSheetProps = {
  title: string
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
}

function wrapTabFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== 'Tab' || event.defaultPrevented) return
  const controls = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(
    'button, input, select, textarea, a[href], [tabindex], [contenteditable="true"]',
  )).filter(control => control.tabIndex >= 0 && !control.matches(':disabled') && control.getClientRects().length > 0)
  const first = controls[0]
  const last = controls.at(-1)
  const boundary = event.shiftKey ? first : last
  if (document.activeElement === boundary) {
    event.preventDefault()
    const next = event.shiftKey ? last : first
    next?.focus()
  }
}

export function BottomSheet({ title, onClose, children, footer }: BottomSheetProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pressedBackdrop = useRef(false)

  useLayoutEffect(() => {
    const dialog = dialogRef.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])

  return createPortal(
    <dialog
      ref={dialogRef}
      className="bottom-sheet"
      aria-label={title}
      onKeyDown={wrapTabFocus}
      onCancel={(event) => {
        event.preventDefault()
        onClose()
      }}
      onPointerDown={(event) => {
        pressedBackdrop.current = event.target === event.currentTarget
      }}
      onClick={(event) => {
        if (pressedBackdrop.current && event.target === event.currentTarget) onClose()
      }}
    >
      <div className="bottom-sheet__panel">
        <button className="bottom-sheet__handle" type="button" aria-label="닫기" onClick={onClose} />
        <div className="bottom-sheet__body">{children}</div>
        {footer && <div className="bottom-sheet__footer">{footer}</div>}
      </div>
    </dialog>,
    document.body,
  )
}
