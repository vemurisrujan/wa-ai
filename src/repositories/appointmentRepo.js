import appointments from '../../data/appointments.js';

function findAppointmentById(id) {
    return appointments.find(a => a.id.toLowerCase() === String(id).toLowerCase());
}

function findNextAppointmentByPhone(phone) {
    return appointments.find(a => a.user_phone === phone);
}

export {
    findAppointmentById,
    findNextAppointmentByPhone
};