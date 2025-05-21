import React from 'react';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { privacyData } from './data';
import { Card, CardBody, Col, Row } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';
const PrivacyCard = ({
  title,
  description
}) => {
  return <Card>
      <CardBody>
        <div className="d-flex align-items-center mb-3">
          <IconifyIcon icon="solar:alt-arrow-right-bold-duotone" className="fs-28 text-primary" />
          <h3 className="mb-0 ms-1 fs-16 fw-semibold">{title}</h3>
        </div>
        <p className="mb-0">{description}</p>
      </CardBody>
    </Card>;
};
const PrivacyPolicyPage = () => {
  return <>
      <PageTitle title="Privacy Policy" subName='Pages' />
      <Row>
        <Col xs={12}>
          {privacyData.map((item, idx) => <PrivacyCard key={idx} {...item} />)}
        </Col>
      </Row>
    </>;
};
export default PrivacyPolicyPage;