import IconifyIcon from '@/components/wrappers/IconifyIcon';
import CategoryMenu from './components/CategoryMenu';
import ProductHead from './components/ProductHead';
import Product from './components/Product';
import { Card, CardHeader, Col, Row } from 'react-bootstrap';
import PageTitle from '@/components/PageTitle';
import CustomPagination from '@/components/CustomPagination';
const ProductGridPage = () => {
  return <>
      <PageTitle title="Product Grid" subName='Product' />
      <Row>
        <Col lg={3}>
          <Card className="bg-light-subtle">
            <CardHeader className="border-0">
              <div className="search-bar me-3 mb-1">
                <span>
                  <IconifyIcon icon="bx-search-alt" />
                </span>
                <input type="search" className="form-control" id="search" placeholder="Search ..." />
              </div>
            </CardHeader>
          </Card>
          <CategoryMenu />
        </Col>
        <Col lg={9}>
          <ProductHead />
          <Product />
          <div className="py-3 border-top">
            <nav aria-label="Page navigation example">
            <CustomPagination />
            </nav>
          </div>
        </Col>
      </Row>
    </>;
};
export default ProductGridPage;