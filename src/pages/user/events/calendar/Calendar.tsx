import { EventClickArg } from '@fullcalendar/core';
import CalendarAddNewEventModal from 'components/modals/CalendarAddNewEventModal';
import CalendarProvider, {
  useCalendarContext
} from 'providers/CalendarProvider';
import CalendarTop from './CalendarTop';
import CalendarHeader from './CalendarHeader';
import CalendarEventModal from 'components/modals/CalendarEventModal';
import { HANDLE_SELECT, SET_CALENDAR_STATE } from 'reducers/CalendarReducer';
import FullCalendar from 'components/base/FullCalendar';
import events from 'data/calendarEvents';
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

const EventCalendar = () => {
  return (
    <CalendarProvider>
      <Calendar />
    </CalendarProvider>
  );
};

const Calendar = () => {
  const { calendarDispatch } = useCalendarContext();

  const handleEventClick = (info: EventClickArg) => {
    if (info.event.url) {
      window.open(info.event.url);
      info.jsEvent.preventDefault();
    } else {
      calendarDispatch({
        type: SET_CALENDAR_STATE,
        payload: {
          selectedEvent: info.event
        }
      });
    }
  };

  return (
    <div>
      <PageBreadcrumb items={[{ label: 'Member List', url: '/members' }]} />
      <div className="mb-9">
        <h2 className="mb-5">Members</h2>
        <AdvanceTableProvider {...{}}>
          <div className="mb-4">
            <Card className="p-3">
              <Row className="g-3 align-items-center justify-content-between flex-wrap">
                {/* Left side: Search box */}
                <Col xs="auto">
                  <SearchBox
                    style={{ width: 200 }}
                    size="sm"
                    placeholder="Search events"
                    // onChange={handleSearchInputChange}
                  />
                </Col>

                {/* Right side: Dropdown and buttons */}
                <Col xs="auto" className="d-flex align-items-center gap-2">
                    <Button
                    onClick={() => {
                      calendarDispatch({
                        type: SET_CALENDAR_STATE,
                        payload: { openNewEventModal: true }
                      });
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
          <CalendarTop />
          <hr></hr>
          <div className="col-md-2 p-0 m-0">
            <div className='text-center'>
            <Button
              onClick={() => {
                calendarDispatch({
                  type: SET_CALENDAR_STATE,
                  payload: { openNewEventModal: true }
                });
              }}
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
            <div className=" mb-9">
              <FullCalendar
                height={800}
                select={info => {
                  calendarDispatch({
                    type: HANDLE_SELECT,
                    payload: info
                  });
                }}
                events={events}
                eventClick={handleEventClick}
              />
            </div>
            <CalendarEventModal />
            {/* <CalendarAddNewEventModal /> */}
            <AddEvent />
          </div>
        </div>
      </div>
    </div>
  );
};

export default EventCalendar;
