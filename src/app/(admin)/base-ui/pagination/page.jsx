import UIExamplesList from '@/components/UIExamplesList';
import { Col, Row } from 'react-bootstrap';
import AllPagination from './components/AllPagination';
import PageTitle from '@/components/PageTitle';
const Pagination = () => {
  return <>
      <PageTitle title="Pagination" subName='Base UI' />
        <Row>
          <Col xl={9}>
            <AllPagination />
          </Col>
          <Col xl={3}>
            <UIExamplesList examples={[{
          link: '#default-buttons',
          label: 'Default Pagination'
        }, {
          link: '#rounded-pagination',
          label: 'Rounded Pagination'
        }, {
          link: '#alignment',
          label: 'Alignment'
        }, {
          link: '#sizing',
          label: 'Sizing'
        }]} />
          </Col>
        </Row>
    </>;
};
export default Pagination;