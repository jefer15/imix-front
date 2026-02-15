export const REQUEST_STATUS_CONFIG = {
  PENDING: {
    label: 'Pendiente',
    color: 'text-gray-600'
  },
  PROCESSING: {
    label: 'Procesando...',
    color: 'text-yellow-600'
  },
  COMPLETED: {
    label: 'Completado',
    color: 'text-green-600'
  },
  FAILED: {
    label: 'Falló',
    color: 'text-red-600'
  }
} as const;
