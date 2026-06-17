import React from 'react'

const services = [
  { id: 1, name: 'Asesoría', description: 'Consultoría profesional para tu proyecto' },
  { id: 2, name: 'Desarrollo', description: 'Desarrollo de software a medida' },
  { id: 3, name: 'Diseño', description: 'Diseño UI/UX y gráfico' },
]

const ServiceSelector = ({ selectedService, onSelect }) => {
  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold mb-4">Selecciona un Servicio</h3>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => onSelect(service)}
            className={`p-4 rounded-lg border-2 transition-all text-left ${
              selectedService?.id === service.id
                ? 'border-primary bg-primary/10'
                : 'border-gray-700 hover:border-gray-600'
            }`}
          >
            <h4 className="font-semibold mb-1">{service.name}</h4>
            <p className="text-sm text-gray-400">{service.description}</p>
          </button>
        ))}
      </div>
    </div>
  )
}

export default ServiceSelector
