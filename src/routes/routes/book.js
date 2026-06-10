import { createConfirmation, getScheduleById, getTicketOptionsForRoute } from '../../models/model.js';

const bookingPage = async (req, res) => {
    const { scheduleId } = req.params;

    const schedule = await getScheduleById(scheduleId);
    if (!schedule) {
        return res.status(404).render('errors/404', { title: 'Page Not Found' });
    }

    const ticketOptions = await getTicketOptionsForRoute(schedule.routeId);

    res.render('routes/book', {
        title: 'Book Trip',
        schedule,
        ticketOptions
    });
};

const processBookingRequest = async (req, res) => {
    const data = req.body;

    const confirmationNum = await createConfirmation(data);

    res.redirect(`/routes/confirmation/${confirmationNum}`);
};

export { bookingPage, processBookingRequest };