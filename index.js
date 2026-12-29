const newAppointmentButton = document.getElementById("new-appointment")
const appointmentModal = document.getElementById("appointment-modal")
const closeAppointment = document.getElementById("close-appointment")
const agendaDate = document.getElementById("agenda-date")
const appointmentDate = document.getElementById("appointment-date")
const appointmentForm = document.getElementById("appointment-form")
const appointmentTemplate = document.getElementById("appointment-template")
const morningList = document.getElementById("morning-list")
const afternoonList = document.getElementById("afternoon-list")
const nightList = document.getElementById("night-list")
const today = dayjs().format("YYYY-MM-DD")
const todayLabel = dayjs().format("DD/MM")
const savedAppointments = localStorage.getItem("petshop-appointments")
const appointments = JSON.parse(savedAppointments || "[]")
const phoneInput = document.getElementById("phone")
const appointmentTime = document.getElementById("appointment-time")
const requiredTextInputs = document.querySelectorAll("#tutor-name, #pet-name, #service")


agendaDate.value = today
agendaDate.min = today
appointmentDate.value = today
appointmentDate.min = today

newAppointmentButton.addEventListener("click", function () {
    appointmentTime.setCustomValidity("")
    appointmentDate.value = agendaDate.value

    appointmentModal.showModal()
})

appointmentForm.addEventListener("submit", function (event) {
    event.preventDefault()

    const formData = new FormData(appointmentForm)

    const tutorName = formData.get("tutorName").trim()
    const petName = formData.get("petName").trim()
    const phone = formData.get("phone").trim()
    const service = formData.get("service").trim()
    const date = formData.get("date").trim()
    const time = formData.get("time").trim()

    const appointment = {
        id: crypto.randomUUID(),
        tutorName,
        petName,
        phone,
        service,
        date,
        time
    }

    const periodList = getPeriodList(time)

    if (!periodList) {
        appointmentTime.setCustomValidity(
            "Escolha um horário entre 09:00 e 12:00, 13:00 e 18:00 ou 19:00 e 21:00."
        )
        
        appointmentTime.reportValidity()
        return
    }

    const hasConflict = appointments.some(function (existingAppointment) {
        return existingAppointment.date === date && existingAppointment.time === time
    })

    if (hasConflict) {
        appointmentTime.setCustomValidity(
            "Já existe um agendamento nessa data e horário. Escolha outro horário."
        )

        appointmentTime.reportValidity()
        return
    }

    appointments.push(appointment)
    
    saveAppointments()
    renderAppointments()

    appointmentForm.reset()
    appointmentModal.close()
})

closeAppointment.addEventListener("click", function () {
    appointmentModal.close()
})

function createAppointmentElement(appointment) {
    const element = appointmentTemplate.content.firstElementChild.cloneNode(true)
    
    element.dataset.id = appointment.id

    const timeElement = element.querySelector("time")

    timeElement.textContent = appointment.time
    timeElement.dateTime = `${appointment.date}T${appointment.time}`

    element.querySelector(".appointment-client strong").textContent = appointment.petName

    element.querySelector(".appointment-client span").textContent = appointment.tutorName

    element.querySelector(".appointment-service").textContent = appointment.service

    const removeButton = element.querySelector(".appointment-remove")

    removeButton.addEventListener("click", function () {
        removeAppointment(appointment.id)
    })

    return element
}

function getPeriodList(time) {
    if (time >= "09:00" && time <= "12:00") {
        return morningList
    } 

    if (time >= "13:00" && time <= "18:00") {
        return afternoonList
    }

    if (time >= "19:00" && time <= "21:00") {
        return nightList
    }

    return null
}

function renderAppointments() {
    morningList.replaceChildren()
    afternoonList.replaceChildren()
    nightList.replaceChildren()

    const appointmentsForDate = appointments.filter(function (appointment) {
        return appointment.date === agendaDate.value
    })

    appointmentsForDate.sort(function (a, b) {
        return a.time.localeCompare(b.time)
    })

    appointmentsForDate.forEach(function (appointment) {
        const periodList = getPeriodList(appointment.time)
        const element = createAppointmentElement(appointment)

        periodList.append(element)
    })
}

agendaDate.addEventListener("change", function () {
    renderAppointments()
})

function removeAppointment(id) {
    const index = appointments.findIndex(function (appointment) {
        return appointment.id === id
    })

    if (index === -1) {
        return
    }

    appointments.splice(index, 1)

    saveAppointments()
    renderAppointments()
}

phoneInput.addEventListener("input", function () {
    const digits = phoneInput.value.replace(/\D/g, "").slice(0,11)

    phoneInput.value = digits.replace(/^(\d{2})(\d)/, "($1) $2").replace(/(\d{4,5})(\d{4})$/, "$1-$2")

    if (digits.length !== 10 && digits.length !== 11) {
        phoneInput.setCustomValidity(
            "Informe um telefone com DDD, totalizando 10 ou 11 dígitos."
        )
    } else {
        phoneInput.setCustomValidity("")
    }
})

appointmentTime.addEventListener("input", function () {
    appointmentTime.setCustomValidity("")
})

appointmentDate.addEventListener("input", function () {
    appointmentTime.setCustomValidity("")
})

requiredTextInputs.forEach(function (input) {
    input.addEventListener("input", function () {
        if (input.value.trim() === "") {
            input.setCustomValidity(
                "Preencha este campo com algo além de espaços."
            )
        } else {
            input.setCustomValidity("")
        }
    })
})

function saveAppointments() {
    localStorage.setItem("petshop-appointments", JSON.stringify(appointments))
}

renderAppointments()