import { forwardRef } from 'react';

const ConfettiCanvas = forwardRef(function ConfettiCanvas(_props, ref) {
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 z-50" />;
});

export default ConfettiCanvas;
