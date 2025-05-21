import PageTitle from '@/components/PageTitle';
import React from 'react';
import State from './components/State';
import Country from './components/Country';
import Performance from './components/Performance';
import TrendingProducts from './components/TrendingProducts';
import Conversions from './components/Conversions';
import Orders from './components/Orders';
import { Col, Row } from 'react-bootstrap';
const DashboardPage = () => {
  return <>
      <PageTitle title='Dashboard' subName='Venton' />
      <Row>
        <State />
        <Country />
      </Row>
      <Row>
        <Col lg={8}>
          <Performance />
        </Col>
        <Col lg={4}>
          <TrendingProducts />
        </Col>
      </Row>
      <Row>
        <Col lg={4}>
          <Conversions />
        </Col>
        <Col lg={8}>
          <Orders />
        </Col>
      </Row>
    </>;
};
export default DashboardPage;