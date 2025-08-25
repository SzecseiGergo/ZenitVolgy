import React from 'react';

export default function Alert({ type, message }) {
  return (
    <div className={`alert alert-${type} text-center mt-3`} role="alert">
      {message}
    </div>
  );
}
