import React, { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import AppointmentCard from '../components/AppointmentCard'
import Spinner from '../components/Spinner'
import { Calendar, Users } from 'lucide-react'

const AdminPanel = () => {
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filterDate, setFilterDate] = useState('')

  useEffect(() => {
    fetchAllAppointments()
  }, [])

  const fetchAllAppointments = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .gte('appointment_date', new Date().toISOString())
        .order('appointment_date', { ascending: true })

      if (error) throw error
      setAppointments(data || [])
    } catch (err) {
      console.error('Error fetching appointments:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCancelAppointment = async (appointmentId) => {
    if (!confirm('¿Estás seguro de que deseas cancelar esta cita?')) return

    try {
      const { error } = await supabase
        .from('appointments')
        .delete()
        .eq('id', appointmentId)

      if (error) throw error
      fetchAllAppointments()
    } catch (err) {
      console.error('Error canceling appointment:', err)
      alert('Error al cancelar la cita. Por favor, intenta nuevamente.')
    }
  }

  const filteredAppointments = filterDate
    ? appointments.filter((apt) => {
        const aptDate = new Date(apt.appointment_date).toDateString()
        const filterDateObj = new Date(filterDate).toDateString()
        return aptDate === filterDateObj
      })
    : appointments

  const groupedAppointments = filteredAppointments.reduce((groups, appointment) => {
    const date = new Date(appointment.appointment_date).toLocaleDateString('es-ES', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
    if (!groups[date]) {
      groups[date] = []
    }
    groups[date].push(appointment)
    return groups
  }, {})

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Panel de Administración</h1>
          <p className="text-gray-400">Gestiona todas las citas del sistema</p>
        </div>

        <div className="grid gap-6 mb-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-card rounded-lg p-6 border border-gray-800">
            <div className="flex items-center gap-3">
              <Calendar className="w-8 h-8 text-primary" />
              <div>
                <p className="text-2xl font-bold">{appointments.length}</p>
                <p className="text-sm text-gray-400">Citas Totales</p>
              </div>
            </div>
          </div>
          <div className="bg-card rounded-lg p-6 border border-gray-800">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-green-500" />
              <div>
                <p className="text-2xl font-bold">
                  {new Set(appointments.map((a) => a.user_email)).size}
                </p>
                <p className="text-sm text-gray-400">Clientes Únicos</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-lg p-6 border border-gray-800 mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <label className="text-sm font-medium">Filtrar por fecha:</label>
            <input
              type="date"
              value={filterDate}
              onChange={(e) => setFilterDate(e.target.value)}
              className="px-4 py-2 bg-background border border-gray-700 rounded-lg focus:outline-none focus:border-primary transition-colors"
            />
            {filterDate && (
              <button
                onClick={() => setFilterDate('')}
                className="text-sm text-primary hover:text-primary-hover transition-colors"
              >
                Limpiar filtro
              </button>
            )}
          </div>
        </div>

        {loading ? (
          <div className="bg-card rounded-lg p-8 border border-gray-800 flex items-center justify-center">
            <Spinner />
          </div>
        ) : Object.keys(groupedAppointments).length === 0 ? (
          <div className="bg-card rounded-lg p-8 border border-gray-800 text-center">
            <p className="text-gray-400">No hay citas programadas</p>
          </div>
        ) : (
          <div className="space-y-6">
            {Object.entries(groupedAppointments).map(([date, dayAppointments]) => (
              <div key={date}>
                <h3 className="text-lg font-semibold mb-4 capitalize">{date}</h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {dayAppointments.map((appointment) => (
                    <AppointmentCard
                      key={appointment.id}
                      appointment={appointment}
                      onCancel={handleCancelAppointment}
                      showCancelButton={true}
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

export default AdminPanel
