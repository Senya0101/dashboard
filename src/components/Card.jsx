import React from 'react';

export const Card = ({
  header,
  children,
  footer,
  className = '',
  onClick,
  onMouseEnter,
  onMouseLeave,
  style = {}
}) => {
  return (
    <div
      className={className}
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        border: '1px solid #e5e7eb',
        borderRadius: '12px',
        margin: '0',
        overflow: 'hidden',
        background: '#fff',
        ...style
      }}
    >
      {header && (
        <div style={{ padding: '15px', borderBottom: '1px solid #e5e7eb', background: '#f8f9fa', fontWeight: 'bold' }}>
          {header}
        </div>
      )}

      <div style={{ padding: '16px' }}>{children}</div>

      {footer && (
        <div style={{ padding: '15px', borderTop: '1px solid #e5e7eb', background: '#f8f9fa' }}>
          {footer}
        </div>
      )}
    </div>
  );
};