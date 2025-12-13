"use client";

export default function Modal({ isOpen, onClose, children, questions }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 ">
      <div className={`bg-white p-6 rounded-lg shadow-lg w-[90%] ${!questions && 'max-w-md'} relative`}>

        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-gray-500 hover:text-black cursor-pointer"
        >
          ✕
        </button>

        {/* Modal content */}
        {children}
      </div>
    </div>
  );
}
