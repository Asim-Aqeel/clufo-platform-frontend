import { ChangeEvent, useState, useEffect, useCallback } from 'react';
import { Card, Col, Form, Row, Button } from 'react-bootstrap';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import SearchBox from 'components/common/SearchBox';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
import usePaginatedTable from 'hooks/usePaginatedTable';
import { apiCall } from 'helpers/api';
import { UilApps, UilBox, UilEdit, UilEye, UilFilter, UilListUl, UilPlus, UilTrash } from '@iconscout/react-unicons';
import { useNavigate } from 'react-router-dom';
import { useModal } from 'hooks/useModal';
import { GenericModal } from 'hooks/genericModal';
import toast from 'react-hot-toast';
import GenericLoader from 'components/base/GenericLoader';
import EmptyState from 'components/base/genericNoRecords';


const productHeaders = {
  ['data.productTitle']: 'Product Title',
  ['data.sku']: 'SKU',
  ['data.productType']: 'Product Type',
  ['data.singlePrice']: 'Single Price',
  ['data.productDescription']: 'Product Description'
};

const ProductList = () => {
  const perPage = 10;
  const navigate = useNavigate();
  const [loader, setLoader] = useState(true);

  const [typeFilter, setTypeFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const { isOpen, open, close } = useModal();
  const [selectedRow, setSelectedRow] = useState(null);
  const [hasNoRecord, setHasNoRecord] = useState(false);
  const [refreshPage, setRefreshPage] = useState(false);


  const fetchCrm = useCallback(async (page: number, perPage: number, sortBy?: string, order?: string) => {
    let query = `/api/club/product?page=${page}&perPage=${perPage}`;
    if (sortBy) query += `&sort=${order === 'desc' ? '-' : ''}${sortBy}`;
    //  if (searchTerm) query += `&search=${searchTerm}`;
    //  if (typeFilter) query += `&type=${typeFilter}`;
    //  if (statusFilter) query += `&status=${statusFilter}`;

    const result = await apiCall(query, { method: 'GET' });
    setLoader(false)

    const total = Number(result.headers.get('X-Total-Count')) || 0;
    setHasNoRecord(result && result.data.length == 0)

    const updatedData = Array.isArray(result?.data)
      ? result.data.map(record => ({
        ...record,
      }))
      : [];

    return { data: updatedData, total };
  }, [searchTerm, typeFilter, statusFilter]);


  const viewProduct = (a: any, row: any) => {
    console.warn(row, "testing")
    navigate('/product/create-product', {
      state: { _id: row._id, ...row?.data, viewOnly: true }
    });
  }

  const editProduct = (a: any, row: any) => {
    navigate('/product/create-product', {
      state: { _id: row._id, ...row?.data }
    });
  };

  const deleteProduct = (_e: any, row: any) => {
    console.warn(row, "deletedRow")
    setSelectedRow(row);
    open();
  }

  const handleDeleteConfirm = async () => {
    setLoader(true)
    const url = `/api/club/product/${selectedRow?._id}`

    const method = 'DELETE'
    try {
      await apiCall(url, { method });
      setLoader(false)
      toast.success(
        'Product Item Deleted successfully!'
      );
      setRefreshPage(!refreshPage)
      close();
      // optionally navigate or reset
    } catch (err: any) {
      toast.error(err.message);
    }
  };

  const actions = [
    {
      label: 'View',
      icon: UilEye,
      onClick: (row: any) => viewProduct('view', row),
      className: 'btn-outline-primary',
    },
    {
      label: 'Edit',
      icon: UilEdit,
      onClick: (row: any) => editProduct('edit', row),
      className: 'btn-outline-warning',
    },
    {
      label: 'Delete',
      icon: UilTrash,
      onClick: (row: any) => deleteProduct('delete', row),
      className: 'btn-outline-danger',
    },
  ];


  const { table, refresh } = usePaginatedTable({
    fetchApi: fetchCrm,
    columns: GenericTablecolumns(productHeaders, actions),
    pageSize: perPage
  });

  useEffect(() => {
    refresh();
  }, [typeFilter, statusFilter, searchTerm, refreshPage]);

  const handleSearchInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value || '';
    setSearchTerm(value);
    table.setGlobalFilter(value);
  };


  if (loader) {
    return <GenericLoader message="Fetching Product Records" />;
  }

  return (
          <div>
              <PageBreadcrumb items={[{ label: 'Product List', url: '/product/product-list' }]} />
              <div className="mb-9">
                  <h2 className="mb-5">Product List</h2>
                  <AdvanceTableProvider {...table}>
                      <div className="mb-4">
                          <Card className="p-3">
                              <Row className="align-items-center justify-content-between flex-wrap g-3">
                                  <Col xs={12} md="auto" className="flex-grow-1">
                                      <SearchBox
                                          style={{ width: '100%', maxWidth: 300 }}
                                          size="sm"
                                          placeholder="Search Product"
                                          onChange={handleSearchInputChange}
                                      />
                                  </Col>
  
                                  <Col xs={12} md="auto" className="d-flex justify-content-end gap-2">
                                      <Button
                                          className="d-flex align-items-center"
                                          variant="outline-primary"
                                          onClick={() => navigate('/product/create-product')}
                                      >
                                          <UilPlus size="16" className="me-1" />
                                          Add Product 
                                      </Button>
  
                                      <Button variant="light" className="p-2 d-flex align-items-center">
                                          <UilApps size="18" />
                                      </Button>
                                      <Button variant="light" className="p-2 d-flex align-items-center">
                                          <UilListUl size="18" />
                                      </Button>
                                  </Col>
                              </Row>
                          </Card>
                      </div>
  
                      <div className="px-4 px-lg-6 bg-body-emphasis border-top border-bottom border-translucent position-relative top-1"
                          style={{ marginLeft: '5px', marginRight: '5px' }}
                      >
                          {hasNoRecord ? <EmptyState
                              icon={<UilBox size={48} />}
                              message="No Product List to display"
                          /> : <GenericTable />}
                      </div>
                  </AdvanceTableProvider>
  
                  <GenericModal
                      show={isOpen}
                      onClose={close}
                      title="Product Deletion"
                      backdrop="static"
                      keyboard={false}
                      confirmText="Yes, Delete"
                      onConfirm={() => {
                          handleDeleteConfirm()
                          close();
                      }}
                  >
                      <h4>
                          {`Are you sure you want to delete ${selectedRow?.data?.name} from your list? `}
                      </h4>
                  </GenericModal>
              </div>
          </div>
      );
  };

export default ProductList;
