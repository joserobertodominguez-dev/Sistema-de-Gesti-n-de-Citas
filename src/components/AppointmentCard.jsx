import React from 'react'
import { Calendar, Clock, X } from 'lucide-react'

const AppointmentCard = ({ appointment, onCancel, showCancelButton = true }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
    })
  }

  return (
    <div className="bg-card rounded-lg p-4 border border-gray-800">
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <h4 className="font-semibold text-lg mb-2">{appointment.service_name}</h4>
          <div className="space-y-1 text-sm text-gray-400">
            <div className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              <span>{formatDate(appointment.appointment_date)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4" />
              <span>{formatTime(appointment.appointment_date)}</span>
            </div>
            {appointment.user_email && (
              <div className="text-xs">
                <span className="text-gray-500">Cliente: </span>
                {appointment.user_email}
              </div>
            )}
          </div>
        </div>
        {showCancelButton && (
          <button
            onClick={() => onCancel(appointment.id)}
            className="flex-shrink-0 p-2 text-red-500 hover:bg-red-500/10 rounded-lg transition-colors"
            title="Cancelar cita"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  )
}

export default AppointmentCard
