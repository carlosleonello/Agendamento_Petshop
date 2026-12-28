const newAppointmentButton = document.getElementById("new-appointment")
const appointmentModal = document.getElementById("appointment-modal")
const closeAppointment = document.getElementById("close-appointment")

newAppointmentButton.addEventListener("click", function () {
    appointmentModal.showModal()
})

closeAppointment.addEventListener("click", function () {
    appointmentModal.close()
})