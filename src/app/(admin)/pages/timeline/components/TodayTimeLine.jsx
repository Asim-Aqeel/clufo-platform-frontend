import { Fragment } from 'react';
import { Card, CardBody, CardTitle, Col, Row } from 'react-bootstrap';
const TodayTimeLine = ({
  timeline
}) => {
  return <Row>
      <Col xs={12}>
        <CardTitle as={'h5'} className="mb-3">Left Timeline</CardTitle>
        {Object.keys(timeline).map((day, idx) => {
        return <Fragment key={idx}>
              <div className="d-flex flex-row fs-18 align-items-center mb-3">
                <h5 className="mb-0">{day}</h5>
              </div>
              <ul className="list-unstyled left-timeline">
                {timeline[day].map((item, idx) => <li className="left-timeline-list" key={idx}>
                    <Card className="d-inline-block">
                      <CardBody>
                        <h5 className="mt-0 fs-16">
                          {item.title}
                          <span className="badge bg-secondary ms-1 align-items-center">{item.important}</span>
                        </h5>
                        <p className="text-muted mb-0">{item.description}</p>
                      </CardBody>
                    </Card>
                  </li>)}
              </ul>
            </Fragment>;
      })}
      </Col>
    </Row>;
};
export default TodayTimeLine;