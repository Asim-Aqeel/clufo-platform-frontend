import SearchBox from 'components/common/SearchBox';
import dayjs from 'dayjs';
import { Col, Row, Form } from 'react-bootstrap';

interface CalendarTopProps {
  selectedMonth: number;
  setSelectedMonth: (month: number) => void;
}

const CalendarTop = ({ selectedMonth, setSelectedMonth }: CalendarTopProps) => {
  const months = dayjs.months();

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

      {/* Right: Search and Month Dropdown */}
      <Col className="w-100 w-md-50 d-flex justify-content-md-end gap-2">
        <SearchBox
          style={{ width: '100%', maxWidth: 200 }}
          size="sm"
          placeholder="Search events"
        />

        <Form.Select
          size="sm"
          style={{ width: 120 }}
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
        >
          {months.map((month, idx) => (
            <option key={idx} value={idx}>
              {month}
            </option>
          ))}
        </Form.Select>
      </Col>
    </Row>
  );
};

export default CalendarTop;
