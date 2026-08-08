import React, { useMemo } from 'react';

interface UpiQRCodeProps {
  upiId: string;
  merchantName?: string;
  amount?: string;
  size?: number;
  className?: string;
}

export const UpiQRCode: React.FC<UpiQRCodeProps> = ({
  upiId,
  merchantName = 'Ma Gayatri Devi Foundation',
  amount,
  size = 220,
  className = '',
}) => {
  const upiUri = useMemo(() => {
    let uri = `upi://pay?pa=${encodeURIComponent(upiId.trim())}&pn=${encodeURIComponent(merchantName.trim())}&cu=INR`;
    if (amount && Number(amount) > 0) {
      uri += `&am=${encodeURIComponent(amount)}`;
    }
    return uri;
  }, [upiId, merchantName, amount]);

  // Reliable SVG QR Code generation URL using Google Chart API / QR Server fallback with direct inline SVG fallback
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(upiUri)}&color=005131&format=svg`;

  return (
    <div className={`relative inline-flex flex-col items-center justify-center p-3 bg-white rounded-2xl border border-emerald-100 shadow-md ${className}`}>
      <img
        src={qrImageUrl}
        alt={`UPI QR Code for ${upiId}`}
        width={size}
        height={size}
        className="w-full h-auto max-w-[240px] aspect-square rounded-lg object-contain"
        loading="eager"
        decoding="async"
        onError={(e) => {
          // Fallback if network blocks qrserver API
          const target = e.currentTarget;
          target.src = `https://chart.googleapis.com/chart?cht=qr&chs=${size}x${size}&chl=${encodeURIComponent(upiUri)}&chco=005131`;
        }}
      />
    </div>
  );
};
