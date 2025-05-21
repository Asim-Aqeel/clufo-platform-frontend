import UIExamplesList from '@/components/UIExamplesList';
import { Col, Row } from 'react-bootstrap';
import AllPlaceholders from './components/AllPlaceholders';
import PageTitle from '@/components/PageTitle';
const PLaceholders = () => {
  return <>
      <PageTitle title="Placeholder" subName='Base UI' />
        <Row>
          <Col xl={9}>
            <AllPlaceholders />
          </Col>
          <Col xl={3}>
            <UIExamplesList examples={[{
          link: '#default',
          label: 'Overview'
        }, {
          link: '#how-works',
          label: 'How it works'
        }, {
          link: '#width',
          label: 'Width'
        }, {
          link: '#color',
          label: 'Color'
        }]} />
          </Col>
        </Row>
    </>;
};
export default PLaceholders;