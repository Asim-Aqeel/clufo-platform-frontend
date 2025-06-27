import { faPencilAlt } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { Modal } from 'react-bootstrap';
import { useCalendarContext } from 'providers/CalendarProvider';
import { useNavigate } from 'react-router-dom';
import dayjs from 'dayjs';

const CalendarEventModal = () => {
    const { selectedEvent, calendarDispatch } = useCalendarContext();
    const navigate = useNavigate();

    const handleClose = () => {
        calendarDispatch({
            type: 'SET_CALENDAR_STATE',
            payload: { selectedEvent: null }
        });
    };

    const handleEdit = () => {
        const eventData = selectedEvent?.extendedProps;
        console.log(selectedEvent)

        navigate('/events/add-event', {
            state: {
                mode: 'edit',
                eventId: selectedEvent?.id,
                form: {
                    eventName: selectedEvent?.title,
                    eventDate: selectedEvent?.start
                        ? dayjs(selectedEvent.start).format('YYYY-MM-DD')
                        : '',
                    eventTime: selectedEvent?.start
                        ? dayjs(selectedEvent.start).format('HH:mm')
                        : '',
                    eventLocation: eventData?.location || '',
                    eventType: eventData?.eventType || 'awayMatch',
                    eventDescription: eventData?.description || '',
                    eventImageA: eventData?.imageUrlA || null,
                    eventImageB: eventData?.imageUrlB || null,
                    previewImageA: eventData?.imageUrlA || null,
                    previewImageB: eventData?.imageUrlB || null
                }
            }
        });
    };

    return (
            <Modal
                centered
                show={!!selectedEvent}
                onHide={handleClose}
                contentClassName="border"
                size ="sm"
            >
                <Modal.Header
                    className="border-bottom"
                    style={{ justifyContent: 'space-between', alignItems: 'center' }}
                >
                    <h4 className="fw-bold fs-5 mb-0">Event Details</h4>
                    <FontAwesomeIcon
                        icon={faPencilAlt}
                        className="cursor-pointer text-primary fs-7"
                        onClick={handleEdit}
                    />
                </Modal.Header>

                <Modal.Body
                    className="px-3 pb-4 pt-3 fs-8"
                    style={{ maxWidth: '100%' }}
                >
                    {selectedEvent && (
                        <>
                            {/* Date */}
                            <div className="mb-3">
                                <div className="fw-semibold fs-9 text-body-secondary">Date</div>
                                <div className="fw-bold fs-7">{dayjs(selectedEvent.start).format('D MMMM YYYY')}</div>
                                <hr style={{ margin: '10px -15px' }} />
                            </div>

                            <div className="mb-3">
                                <div className="fw-semibold fs-9 text-body-secondary">Event title</div>
                                <span className="fw-bold fs-7">{selectedEvent.title}</span>

                                <div className="d-flex align-items-center gap-2 mt-1">
                                    {selectedEvent.extendedProps?.imageUrlA && (
                                        <img
                                            src={selectedEvent.extendedProps.imageUrlA}
                                            alt="Team A"
                                            style={{ borderRadius: "10px", height: 50, width: 50, objectFit: 'cover' }}
                                        />
                                    )}
                                    <span>VS</span>
                                    {selectedEvent.extendedProps?.imageUrlB && (
                                        <img
                                            src={selectedEvent.extendedProps.imageUrlB}
                                            alt="Team B"
                                            style={{ borderRadius: "10px", height: 50, width: 50, objectFit: 'cover' }}
                                        />
                                    )}
                                </div>
                                <hr style={{ margin: '10px -15px' }} />
                            </div>

                            {/* Label */}
                            <div className="mb-3">
                                <div className="fw-semibold fs-9 text-body-secondary">Event Label</div>
                                <span className="fw-bold fs-7">
                                    {selectedEvent.extendedProps?.label ||
                                        (selectedEvent.extendedProps?.eventType === 'awayMatch'
                                            ? 'Away Match'
                                            : selectedEvent.extendedProps?.eventType === 'homeMatch'
                                                ? 'Home Match'
                                                : 'Training')}
                                </span>
                                <hr style={{ margin: '10px -15px' }} />
                            </div>

                            {/* Location */}
                            <div className="mb-2">
                                <div className="fw-semibold fs-9 text-body-secondary">Location</div>
                                <div className="fw-bold fs-7">{selectedEvent.extendedProps?.location}</div>
                            </div>
                        </>
                    )}
                </Modal.Body>
            </Modal>
    );
};

export default CalendarEventModal;