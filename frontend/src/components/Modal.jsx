export default function Modal({ children, isOpen, onClose }) {
  if (!isOpen) return null

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal__children" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Cerrar">
          &times;
        </button>
        {children}
      </div>
    </div>
  )
}