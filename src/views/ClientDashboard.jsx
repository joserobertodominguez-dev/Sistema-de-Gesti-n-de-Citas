import React, { useState, useEffect } from 'react'
import { supabase } from '../supabaseClient'
import ServiceSelector from '../components/ServiceSelector'
import Calendar from '../components/Calendar'
import AppointmentCard from '../components/AppointmentCard'
import Spinner from '../components/Spinner'
import { CheckCircle, Plus } from 'lucide-react'

const ClientDashboard = ({ user }) => {
  const [selectedService, setSelectedService] = useState(null)
  const [selectedDate, setSelectedDate] = useState(null)
  const [selectedTime, setSelectedTime] = useState(null)
  const [appointments, setAppointments] = useState([])
  const [loading, setLoading] = useState(true)
  const [booking, setBooking] = useState(false)
  const [showBookingForm, setShowBookingForm] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  useEffect(() => {
    fetchAppointments()
  }, [user])

  const fetchAppointments = async () => {
    setLoading(true)
    try {
      const { data, error } = await supabase
        .from('appointments')
        .select('*')
        .eq('user_id', user.id)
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

  const handleBookAppointment = async () => {
    if (!selectedService || !selectedDate || !selectedTime) return

    setBooking(true)
    try {
      const appointmentDateTime = new Date(selectedDate)
      const [hours, minutes] = selectedTime.split(':')
      appointmentDateTime.setHours(parseInt(hours), parseInt(minutes), 0, 0)

      const { data, error } = await supabase
        .from('appointments')
        .insert([
          {
            user_id: user.id,
            user_email: user.email,
            service_name: selectedService.name,
            appointment_date: appointmentDateTime.toISOString(),
          },
        ])
        .select()

      if (error) throw error

      setSuccessMessage('¡Cita reservada con éxito!')
      setSelectedService(null)
      setSelectedDate(null)
      setSelectedTime(null)
      setShowBookingForm(false)
      
      setTimeout(() => setSuccessMessage(''), 3000)
      fetchAppointments()
    } catch (err) {
      console.error('Error booking appointment:', err)
      alert('Error al reservar la cita. Por favor, intenta nuevamente.')
    } finally {
      setBooking(false)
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
      fetchAppointments()
    } catch (err) {
      console.error('Error canceling appointment:', err)
      alert('Error al cancelar la cita. Por favor, intenta nuevamente.')
    }
  }

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto p-4 sm:p-6 lg:p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">Mis Citas</h1>
          <p className="text-gray-400">Gestiona tus citas y reserva nuevas sesiones</p>
        </div>

        {successMessage && (
          <div className="bg-green-500/10 border border-green-500 text-green-500 px-4 py-3 rounded-lg mb-6 flex items-center gap-2">
            <CheckCircle className="w-5 h-5" />
            {successMessage}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-2">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold">Nueva Reserva</h2>
              {!showBookingForm && (
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="flex items-center gap-2 px-4 py-2 bg-primary hover:bg-primary-hover rounded-lg transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  <span className="hidden sm:inline">Reservar</span>
                </button>
              )}
            </div>

            {showBookingForm ? (
              <div className="bg-card rounded-lg p-6 border border-gray-800 space-y-6">
                <ServiceSelector
                  selectedService={selectedService}
                  onSelect={setSelectedService}
                />
                {selectedService && (
                  <Calendar
                    selectedDate={selectedDate}
                    onDateSelect={setSelectedDate}
                    selectedTime={selectedTime}
                    onTimeSelect={setSelectedTime}
                  />
                )}
                {selectedService && selectedDate && selectedTime && (
                  <button
                    onClick={handleBookAppointment}
                    disabled={booking}
                    className="w-full py-3 bg-primary hover:bg-primary-hover text-white font-semibold rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {booking ? (
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    ) : (
                      'Confirmar Reserva'
                    )}
                  </button>
                )}
                <button
                  onClick={() => {
                    setShowBookingForm(false)
                    setSelectedService(null)
                    setSelectedDate(null)
                    setSelectedTime(null)
                  }}
                  className="w-full py-2 text-gray-400 hover:text-white transition-colors"
                >
                  Cancelar
                </button>
              </div>
            ) : (
              <div className="bg-card rounded-lg p-8 border border-gray-800 text-center">
                <Plus className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 mb-4">No tienes una reserva en proceso</p>
                <button
                  onClick={() => setShowBookingForm(true)}
                  className="px-6 py-3 bg-primary hover:bg-primary-hover rounded-lg transition-colors"
                >
                  Comenzar Reserva
                </button>
              </div>
            )}
          </div>

          <div>
            <h2 className="text-xl font-semibold mb-4">Mis Citas Programadas</h2>
            {loading ? (
              <div className="bg-card rounded-lg p-8 border border-gray-800 flex items-center justify-center">
                <Spinner />
              </div>
            ) : appointments.length === 0 ? (
              <div className="bg-card rounded-lg p-8 border border-gray-800 text-center">
                <p className="text-gray-400">No tienes citas programadas</p>
              </div>
            ) : (
              <div className="space-y-3">
                {appointments.map((appointment) => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    onCancel={handleCancelAppointment}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ClientDashboard
