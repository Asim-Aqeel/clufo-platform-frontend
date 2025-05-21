import IconifyIcon from '@/components/wrappers/IconifyIcon';
import React from 'react';
import { Pagination } from 'react-bootstrap';
const CustomPagination = () => {
  return <Pagination className="pagination-rounded m-0 justify-content-end">
      <Pagination.Item>
        <IconifyIcon icon="bx:left-arrow-alt" />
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
        <IconifyIcon icon="bx:right-arrow-alt" />
      </Pagination.Item>
    </Pagination>;
};
export default CustomPagination;