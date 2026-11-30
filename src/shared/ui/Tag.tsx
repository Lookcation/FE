import './Tag.css'

export function Tag({ children }: { children: string }) {
  return <span className="tag"><span className="tag__label">{children}</span></span>
}
