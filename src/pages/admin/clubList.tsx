import { ChangeEvent, useCallback, useEffect } from 'react';
import { Col, Row } from 'react-bootstrap';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import SearchBox from 'components/common/SearchBox';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { apiCall } from 'helpers/api';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
import toast from 'react-hot-toast';
import usePaginatedTable from 'hooks/usePaginatedTable';
import { icon } from 'leaflet';

export type ClubList = {
  name: string;
  email: string;
  status: string;
  city: string;
  country: string;
  createdAt: string;
};

const clubHeaders = {
  name: 'Club Name',
  email: 'Email',
  status: 'Status',
  city: 'City',
  country: 'Country',
  createdAt: 'Created At',
};

const ClubList = () => {
  const perPage = 10;
  const actions = [
    {
      label: 'Approve',
      onClick: (row: any) => updateClubStatus('approve', row),
      className: 'btn-outline-primary',
      icon: ""
    },
    {
      label: 'Reject',
      onClick: (row: any) => updateClubStatus('reject', row),
      className: 'btn-outline-warning',
      icon: ""
    },
  ];

  const fetchClubs = useCallback(async (page: number, perPage: number) => {
    const result = await apiCall(`/api/admin/clubs?page=${page}&perPage=${perPage}`, {
      method: 'GET',
    });
    const total = Number(result.headers.get('X-Total-Count')) || 0;
    return { data: result.data, total };
  }, []);

  const { table, refresh } = usePaginatedTable({
    fetchApi: fetchClubs,
    columns: GenericTablecolumns(clubHeaders, actions),
    pageSize: perPage,
  });

  useEffect(() => {
    refresh(); // this triggers the API call with new filters
  }, []);


  const handleSearchInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    table.setGlobalFilter(e.target.value || undefined);
  };

  const updateClubStatus = async (status: string, row: any) => {
    try {
      await apiCall(`/api/admin/clubs/${row._id}/${status}`, {
        method: 'PUT',
      });
      toast.success(`Club ${status} successfully`);
      fetchClubs
    } catch (error: any) {
      toast.error(`Failed to ${status} club: ${error.message}`);
    }
  }

  return (
    <div>
      <PageBreadcrumb items={[{ label: 'Club List', url: '/clubs' }]} />
      <div className="mb-9">
        <h2 className="mb-5">Clubs</h2>

        <AdvanceTableProvider {...table}>
          <div className="mb-4">
            <Row className="g-3">
              <Col xs="auto">
                <SearchBox
                  placeholder="Search clubs"
                  onChange={handleSearchInputChange}
                />
              </Col>
              <Col
                xs="auto"
                className="scrollbar overflow-hidden-y flex-grow-1"
              />
            </Row>
          </div>

          <div className="mx-n4 px-4 mx-lg-n6 px-lg-6 bg-body-emphasis border-top border-bottom border-translucent position-relative top-1">
            <GenericTable />
          </div>
        </AdvanceTableProvider>
      </div>
    </div>
  );
};

export default ClubList;
