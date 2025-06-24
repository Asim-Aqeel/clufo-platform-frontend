import React, { useState } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import dayjs from 'dayjs'; // for formatting

const CalendarLeft = () => {
  const [value, setValue] = useState(new Date());
  const [activeStartDate, setActiveStartDate] = useState(new Date());
  return (


    <div style={{ maxWidth: 220, padding: 8 }}>
      <div className="mb-2 fw-bold fs-6">
        {dayjs(activeStartDate).format('MMMM YYYY')}
      </div>
      <Calendar
        value={value}
        view="month"
        defaultActiveStartDate={new Date()}
        minDetail="month"
        maxDetail="month"
        showNavigation={false}
        showNeighboringMonth={false}
        locale="en-US"
        formatShortWeekday={(_, date) =>
          ['S', 'M', 'T', 'W', 'T', 'F', 'S'][date.getDay()]
        }
        tileClassName={({ date }) =>
          date.toDateString() === new Date().toDateString()
            ? 'react-calendar__tile--now'
            : ''
        }
        className="border-0 shadow-none"
      />
    </div>

  );
};

export default CalendarLeft;
