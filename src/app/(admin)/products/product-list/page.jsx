import { Col, Row } from 'react-bootstrap';
import ProductList from './Components/ProductList';
import PageTitle from '@/components/PageTitle';
const ProductListPage = () => {
  return <>
      <PageTitle title="Product List" subName='Product' />
      <Row>
        <Col xl={12}>
          <ProductList />
        </Col>
      </Row>
    </>;
};
export default ProductListPage;