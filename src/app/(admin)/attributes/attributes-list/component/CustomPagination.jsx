import React from 'react';
import { Pagination } from 'react-bootstrap';
const CustomPagination = () => {
  return <Pagination className="justify-content-end mb-0">
      <Pagination.Item>
        Previous
      </Pagination.Item>
      <Pagination.Item className=" active">
        1
      </Pagination.Item>
      <Pagination.Item>
        2
      </Pagination.Item>
      <Pagination.Item>
        3
      </Pagination.Item>
      <Pagination.Item>
        Next
      </Pagination.Item>
    </Pagination>;
};
export default CustomPagination;