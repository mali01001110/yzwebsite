import { useId } from 'react'
import { Dialog } from './Dialog'

type Props = { src: string; title: string; alt: string; onClose: () => void }

/** Full-size view of a scanned document (resume, certificates, diplomas). */
export function ImageLightbox({ src, title, alt, onClose }: Props) {
  const titleId = useId()
  return (
    <Dialog labelledBy={titleId} onClose={onClose} className="dialog--image">
      <h3 id={titleId} className="dialog__title">
        {title}
      </h3>
      <img className="dialog__image" src={src} alt={alt} />
    </Dialog>
  )
}
