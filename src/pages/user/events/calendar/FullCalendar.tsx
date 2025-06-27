import React from 'react';
import ReactFullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import timeGridPlugin from '@fullcalendar/timegrid';
import interactionPlugin from '@fullcalendar/interaction';
import { useEffect } from 'react';
import { CalendarOptions } from '@fullcalendar/core';
import { useCalendarContext } from 'providers/CalendarProvider';
import { useAppContext } from 'providers/AppProvider';
import { INITIALIZE_CALENDAR } from 'reducers/CalendarReducer';

interface FullCalendarProps extends CalendarOptions {}

const FullCalendar = React.forwardRef<ReactFullCalendar, FullCalendarProps>(
  (props, ref) => {
    const {
      config: { isRTL }
    } = useAppContext();
    const { view, calendarDispatch } = useCalendarContext();

    useEffect(() => {
      const calendarApi = (ref as React.MutableRefObject<ReactFullCalendar>)?.current?.getApi();
      if (calendarApi) {
        calendarDispatch({ type: INITIALIZE_CALENDAR, payload: calendarApi });
      }
    }, []);

    return (
      <ReactFullCalendar
        ref={ref}
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView={view}
        headerToolbar={false}
        dayMaxEvents={3}
        stickyHeaderDates={false}
        editable
        selectable
        selectMirror
        direction={isRTL ? 'rtl' : 'ltr'}
        eventTimeFormat={{
          hour: 'numeric',
          minute: '2-digit',
          omitZeroMinute: true,
          meridiem: true
        }}
        {...props}
      />
    );
  }
);

FullCalendar.displayName = 'FullCalendar'; 

export default FullCalendar;