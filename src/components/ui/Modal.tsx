import { ReactNode } from 'react';
import { X } from 'lucide-react';

// 1. Definimos qué props (propiedades) acepta nuestro Modal
interface ModalProps {
    isOpen: boolean;          // ¿Está abierto?
    onClose: () => void;      // Función para cerrar
    children: ReactNode;      // El contenido que va dentro (el formulario)
    title?: string;           // Título opcional
}

export default function Modal({ isOpen, onClose, children, title }: ModalProps) {
    // 2. Lógica de renderizado: Si está cerrado, no devolvemos nada (null)
    if (!isOpen) return null;

    return (
        // 3. OVERLAY: El fondo oscuro que cubre toda la pantalla
        // fixed inset-0: Se pega a los 4 bordes de la pantalla
        // z-50: Se pone encima de todo lo demás
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">

            {/* 4. CONTAINER: La cajita blanca */}
            {/* max-w-md: Ancho máximo mediano para que no sea gigante */}
            <div className="bg-white rounded-2xl w-full max-w-md relative shadow-xl overflow-hidden animate-in fade-in zoom-in duration-200">

                {/* Header del Modal */}
                <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">
                        {title || 'Modal'}
                    </h2>

                    {/* Botón de Cerrar (X) */}
                    <button
                        onClick={onClose}
                        className="text-gray-400 hover:text-gray-600 transition-colors p-1 rounded-full hover:bg-gray-100"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* 5. CONTENT: Aquí va el contenido dinámico (tu formulario) */}
                <div className="p-6">
                    {children}
                </div>

            </div>
        </div>
    );
}
