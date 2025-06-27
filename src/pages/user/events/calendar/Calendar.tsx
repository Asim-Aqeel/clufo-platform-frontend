import { EventClickArg } from '@fullcalendar/core';
import CalendarProvider, { useCalendarContext } from 'providers/CalendarProvider';
import CalendarTop from './CalendarTop';
import CalendarEventModal from './CalendarEventModal';
import { HANDLE_SELECT, SET_CALENDAR_STATE } from 'reducers/CalendarReducer';
import FullCalendar from './FullCalendar';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import Button from 'components/base/Button';
import { Card, Col, Form, Row } from 'react-bootstrap';
import SearchBox from 'components/common/SearchBox';
import { UilApps, UilFilter, UilListUl, UilUser } from '@iconscout/react-unicons';
import CalendarLeft from './CalenderLeft';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import AddEvent from './AddEvent';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState, useRef } from 'react';
import { apiCall } from 'helpers/api';
import { useLocation } from 'react-router-dom';
import dayjs from 'dayjs';
import ReactFullCalendar from '@fullcalendar/react';


const EventCalendar = () => {
  return (
    <CalendarProvider>
      <Calendar />
    </CalendarProvider>
  );
};

const Calendar = () => {

  interface CalendarEvent {
    id: string;
    title: string;
    start: string;
    description?: string;
    label?: string;
    className?: string;
    location?: string;
    allDay: boolean;
    extendedProps: {
      eventType: string;
      imageUrlA?: string;
      imageUrlB?: string;
      description?: string;
      location?: string;
    };
  }

  const { calendarDispatch, openNewEventModal } = useCalendarContext();
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [selectedMonth, setSelectedMonth] = useState<number>(dayjs().month());
  const navigate = useNavigate();
  const location = useLocation();
  const calendarRef = useRef<ReactFullCalendar>(null);

  const getEventsFromBackend = async (): Promise<CalendarEvent[]> => {
    try {
      const res = await apiCall('/api/club/event');
      return res.data.map((event: any): CalendarEvent => ({
        id: event._id,
        title: event.data.eventName,
        start: `${event.data.eventDate} ${event.data.eventTime}`,
        description: event.data.eventDescription,
        label: event.data.eventType,
        className: 'text-primary',
        location: event.data.eventLocation,
        allDay: false,
        extendedProps: {
          eventType: event.data.eventType,
          imageUrlA: event.data.imageUrlA,
          imageUrlB: event.data.imageUrlB,
          description: event.data.eventDescription,
          location: event.data.eventLocation
        }
      }));
    } catch (error) {
      console.error('Failed to fetch events', error);
      return [];
    }
  };

  useEffect(() => {
    const fetchEvents = async () => {
      const realEvents: CalendarEvent[] = await getEventsFromBackend();
      setEvents(realEvents);
    };
    fetchEvents();
  }, [location.state?.refresh]);

  useEffect(() => {
    if (calendarRef.current) {
      const calendarApi = calendarRef.current.getApi();
      const year = dayjs().year();
      calendarApi.gotoDate(new Date(year, selectedMonth, 1));
    }
  }, [selectedMonth]);

  const handleEventClick = (info: EventClickArg) => {
    if (info.event.url) {
      window.open(info.event.url);
      info.jsEvent.preventDefault();
    } else {
      // console.log(info.event.extendedProps)
      calendarDispatch({
        type: SET_CALENDAR_STATE,
        payload: {
          selectedEvent: info.event
        }
      });
    }
  };

  const handleAddButton = () => {
    navigate('/events/add-event');
  }

  const filteredEvents = events.filter(event =>
    dayjs(event.start).month() === selectedMonth
  );

  return (
    <div>
      {openNewEventModal ? (
        <AddEvent />
      ) : (
        <>
          <PageBreadcrumb items={[{ label: 'Event Calendar', url: '/events/eventCalendar' }]} />
          <div className="mb-9">
            <h2 className="mb-5">Events</h2>
            <AdvanceTableProvider {...{}}>
              <div className="mb-4">
                <Card className="p-3">
                  <Row className="g-3 align-items-center justify-content-between flex-wrap">
                    <Col xs="auto">
                      <SearchBox
                        style={{ width: 200 }}
                        size="sm"
                        placeholder="Search events"
                      />
                    </Col>

                    <Col xs="auto" className="d-flex align-items-center gap-2">
                      <Button
                        onClick={() => {
                          handleAddButton()
                        }}
                        variant="primary"
                        size="sm"
                        startIcon={<FontAwesomeIcon icon={faPlus} className="fs-10 me-2" />}
                      >
                        Add New Event
                      </Button>

                      <Button variant="light" className="p-2 d-flex align-items-center">
                        <UilApps size="18" />
                      </Button>
                      <Button variant="light" className="p-2 d-flex align-items-center">
                        <UilListUl size="18" />
                      </Button>
                    </Col>
                  </Row>
                </Card>
              </div>
            </AdvanceTableProvider>

            <div className="row bg-white p-2">
              <CalendarTop
                selectedMonth={selectedMonth}
                setSelectedMonth={setSelectedMonth}
              />
              <hr />
              <div className="col-md-2 p-0 m-0">
                <div className="text-center">
                  <Button
                    onClick={() => { handleAddButton() }}
                    variant="primary"
                    size="sm"
                    style={{ fontSize: '0.8rem', padding: '0.5rem 2.5rem' }}
                    startIcon={<FontAwesomeIcon icon={faPlus} className="fs-10 me-2" />}
                  >
                    Add New Event
                  </Button>
                </div>
                <CalendarLeft />
              </div>

              <div className="col-md-10">
                <div className="mb-9">
                  <FullCalendar
                    ref={calendarRef}
                    height={800}
                    events={filteredEvents}
                    eventClick={handleEventClick}
                    select={info => {
                      calendarDispatch({ type: HANDLE_SELECT, payload: info });
                    }}
                  />
                </div>
                <CalendarEventModal />
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default EventCalendar;