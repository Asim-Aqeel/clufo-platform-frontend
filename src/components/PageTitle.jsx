import React from 'react';
import IconifyIcon from './wrappers/IconifyIcon';
import { Breadcrumb, BreadcrumbItem, Col, Row } from 'react-bootstrap';
const PageTitle = ({
  title,
  subName
}) => {
  return <>
    <title>
      {`${title} | Venton ReactJs - Responsive Admin Dashboard Template`}
    </title>
    <Row>
      <Col xs={12}>
        <div className="page-title-box">
          <h4 className="mb-0 fw-semibold">{title}</h4>
          <nav aria-label="breadcrumb">
            <Breadcrumb className="d-flex align-items-center mb-0">
              <BreadcrumbItem className=""><a href="">{subName}</a></BreadcrumbItem>
             <BreadcrumbItem className='content-none'> <IconifyIcon icon='bx:chevron-right' /></BreadcrumbItem>
              <BreadcrumbItem className="content-none active">{title}</BreadcrumbItem>
            </Breadcrumb>
          </nav>
        </div>
      </Col>
    </Row>
    </>;
};
export default PageTitle;