import SearchBox from 'components/common/SearchBox';
import dayjs from 'dayjs';
import { Col, Row } from 'react-bootstrap';

const CalendarTop = () => {
  return (
    <Row className="mb-4 align-items-start flex-column flex-md-row gap-2 gap-md-0 pt-2">
      {/* Left: Title and date */}
      <Col className="w-100 w-md-50">
        <h4 className="mb-1 text-body-emphasis fw-bold fs-md-6">
          <span className="calendar-day d-block d-md-inline">
            {dayjs().format('MMM YYYY')}
          </span>
        </h4>
        <p className="mb-0">
          <span className="calendar-day">
            Today: {dayjs().format('D MMM YYYY')}
          </span>
        </p>
      </Col>

      {/* Right: Search box */}
      <Col className="w-100 w-md-50 d-flex justify-content-md-end">
        <SearchBox
          style={{ width: '100%', maxWidth: 250 }}
          size="sm"
          placeholder="Search events"
          // onChange={handleSearchInputChange}
        />
      </Col>
    </Row>
  );
};

export default CalendarTop;
