import { X } from 'lucide-react';

interface CertificateModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CertificateModal({ isOpen, onClose }: CertificateModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-[#ADD8E6] hover:bg-[#9BC8D9] text-white p-2 rounded-lg transition-colors duration-300 z-10"
        >
          <X size={24} />
        </button>

        <img
          src="/CamScanner_08.03.2026_10.34_page-0001.jpg"
          alt="Silver Yoga 60+ Certificate"
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
