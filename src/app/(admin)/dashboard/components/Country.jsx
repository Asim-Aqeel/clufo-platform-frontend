import { WorldVectorMap } from '@/components/VectorMap';
import React, { Fragment } from 'react';
import { CountryData } from '../data';
import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { Card, CardBody, CardHeader, CardTitle, Col, ProgressBar, Row } from 'react-bootstrap';
const Country = () => {
  const options = {
    map: 'world',
    zoomOnScroll: true,
    zoomButtons: false,
    markersSelectable: true,
    markers: [{
      name: 'Canada',
      coords: [56.1304, -106.3468]
    }, {
      name: 'Brazil',
      coords: [-14.235, -51.9253]
    }, {
      name: 'Russia',
      coords: [61, 105]
    }, {
      name: 'China',
      coords: [35.8617, 104.1954]
    }, {
      name: 'United States',
      coords: [37.0902, -95.7129]
    }],
    markerStyle: {
      initial: {
        fill: '#7f56da'
      },
      selected: {
        fill: '#22c55e'
      }
    },
    labels: {
      markers: {
        render: marker => marker.name
      }
    },
    regionStyle: {
      initial: {
        fill: 'rgba(169,183,197, 0.3)',
        fillOpacity: 1
      }
    }
  };
  return <Col xxl={7}>
      <Card>
        <CardHeader className="d-flex align-items-center justify-content-between gap-2">
          <CardTitle as={'h4'}>Performance by Country</CardTitle>
          <div>
            <button type="button" className="btn btn-sm btn-outline-light">ALL</button>&nbsp;
            <button type="button" className="btn btn-sm btn-outline-light">1M</button>&nbsp;
            <button type="button" className="btn btn-sm btn-outline-light">6M</button>&nbsp;
            <button type="button" className="btn btn-sm btn-outline-light active">1Y</button>
          </div>
        </CardHeader>
        <CardBody className="pt-1 px-2">
          <Row className="align-items-center">
            <Col lg={7}>
              <WorldVectorMap height="230px" width="100%" options={options} />
            </Col>
            <Col lg={5} dir="ltr">
              <div className="p-3 pb-2">
                {CountryData.map((item, idx) => <Fragment key={idx}>
                      <div className="d-flex justify-content-between align-items-center" key={idx}>
                        <p className="mb-1">
                          <IconifyIcon icon={item.flag} className="fs-16 align-middle me-1" /> <span className="align-middle">{item.title}</span>
                        </p>
                      </div>
                      <Row className="align-items-center mb-3">
                        <Col>
                          <ProgressBar variant={item.variant} className='progress-sm' now={item.progress} />
                        </Col>
                        <Col xs={'auto'}>
                          <p className="mb-0 fs-13 fw-semibold">659k</p>
                        </Col>
                      </Row>
                    </Fragment>)}
              </div>
            </Col>
          </Row>
        </CardBody>
      </Card>
    </Col>;
};
export default Country;