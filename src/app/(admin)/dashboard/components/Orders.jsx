import IconifyIcon from '@/components/wrappers/IconifyIcon';
import { getAllOrders } from '@/helpers/data';
import React from 'react';
import CustomPagination from './CustomPagination';
import { Card, CardFooter, CardHeader, CardTitle, Row, Table } from 'react-bootstrap';
import { useFetchData } from '@/hooks/useFetchData';
const Orders = () => {
  const orderData = useFetchData(getAllOrders);
  return <Card>
      <CardHeader className="d-flex align-items-center justify-content-between">
        <CardTitle as={'h4'}>
          Recent Orders
        </CardTitle>
        <a href="" className="btn btn-sm btn-soft-primary">
          <IconifyIcon icon='bx:plus' className="me-1" />Create Order
        </a>
      </CardHeader>
      <div className="table-responsive table-centered">
        <Table className="table-hover table-sm mb-0">
          <thead className="bg-light bg-opacity-50">
            <tr>
              <th className="ps-3 border-0">
                Order ID.
              </th>
              <th className="border-0">
                Date
              </th>
              <th className="border-0">
                Product
              </th>
              <th className="border-0">
                Customer Name
              </th>
              <th className="border-0">
                Phone No.
              </th>
              <th className="border-0">
                Address
              </th>
              <th className="border-0">
                Payment Type
              </th>
              <th className="border-0">
                Status
              </th>
            </tr>
          </thead>
          <tbody>
            {orderData?.slice(0, 5).map((item, idx) => <tr key={idx}>
                  <td className="ps-3">
                    <a href="">#TZ{idx + 1}</a>
                  </td>
                  <td>{item.product?.date.toLocaleString('en-us', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}</td>
                  <td>
                    {item.product?.image && <img src={item.product?.image} alt="product-1(1)" className="img-fluid avatar-sm" />}
                  </td>
                  <td>
                    <a href="#!">{item.customer?.name}</a>
                  </td>
                  <td>{item.customer?.phone}</td>
                  <td>{item.customer?.address}</td>
                  <td>{item.paymentMethod}</td>
                  <td>
                    <IconifyIcon icon='bxs:circle' className={`text-${item.paymentStatus == 'Unpaid' ? 'danger' : 'success'} me-1`} />{item.paymentStatus}
                  </td>
                </tr>)}
          </tbody>
        </Table>
      </div>
      <CardFooter className="border-top">
        <Row className="align-items-center g-3">
          <div className="col-sm">
            <div className="text-muted">
              Showing
              <span className="fw-semibold">5</span>
              of
              <span className="fw-semibold">90,521</span>
              orders
            </div>
          </div>
          <div className="col-sm-auto">
            <CustomPagination />
          </div>
        </Row>
      </CardFooter>
    </Card>;
};
export default Orders;