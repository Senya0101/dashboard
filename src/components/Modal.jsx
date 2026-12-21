import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { Button } from './Button';

export const Modal = ({
  isOpen,
  onClose,
  children,
  maxWidth = '720px',
  onMouseEnter,
  onMouseLeave
}) => {
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose();
    };

    if (isOpen) {
      window.addEventListener('keydown', handleEsc);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      window.removeEventListener('keydown', handleEsc);
      document.body.style.overflow = 'auto';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(15, 23, 42, 0.55)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        zIndex: 100
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onMouseEnter={onMouseEnter}
        onMouseLeave={onMouseLeave}
        style={{
          background: '#d4a4a4',
          padding: '24px',
          borderRadius: '16px',
          width: '100%',
          maxWidth,
          position: 'relative'
        }}
      >
        <Button
          variant="outline"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '14px',
            right: '14px',
            padding: '6px',
            border: 'none',
            background: 'transparent'
          }}
        >
          <X size={18} />
        </Button>

        {children}
      </div>
    </div>
  );
};