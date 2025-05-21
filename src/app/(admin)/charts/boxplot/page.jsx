import UIExamplesList from '@/components/UIExamplesList';
import { Col, Row } from 'react-bootstrap';
import AllBoxPlotCharts from './components/AllBoxPlotCharts';
import PageTitle from '@/components/PageTitle';
const BoxPlotCharts = () => {
  return <>
      <PageTitle title="Apex Boxplot Chart" subName='Charts' />
      <Row>
        <Col xl={9}>
          <AllBoxPlotCharts />
        </Col>
        <Col xl={3}>
          <UIExamplesList examples={[{
          link: '#basic',
          label: 'Basic Boxplot'
        }, {
          link: '#scatter',
          label: 'Scatter Boxplot'
        }]} />
        </Col>
      </Row>
    </>;
};
export default BoxPlotCharts;