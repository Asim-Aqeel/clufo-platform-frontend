import { useEffect, useState, ChangeEvent } from 'react';
import { Col, Row } from 'react-bootstrap';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import SearchBox from 'components/common/SearchBox';
import useAdvanceTable from 'hooks/useAdvanceTable';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { apiCall } from 'helpers/api';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
import toast from 'react-hot-toast';

export type ClubList = {
  firstName: string;
  email: string;
  status: string;
  city: string;
  country: string;
  createdAt: string;
};

const memberHeaders = {
  ['data.firstName']: 'Member',
  ['data.email']: 'Email',
  ['data.playerTeam']: 'Team',
  ['data.paymentStatus']: 'Payment Status',
  ['data.memberType']: 'Member Type',
  createdAt: 'Created At',
};

const MemberList = () => {
  const actions = [
    {
      label: 'Approve',
      onClick: (row: any) => updateClubStatus('approve', row),
      className: 'btn-outline-primary',
    },
    {
      label: 'Reject',
      onClick: (row: any) => updateClubStatus('reject', row),
      className: 'btn-outline-warning',
    },
  ];
  const [memberData, setMmeberData] = useState([]);

  // Fetch club list from API
  useEffect(() => {
    fetchmembers();
  }, []);

  const fetchmembers = async () => {
    try {
      const result = await apiCall('/api/club/member', {
        method: 'GET',
      });
      setMmeberData(result);
    } catch (error: any) {
      console.error('Failed to fetch members:', error);
    }
  };

  const table = useAdvanceTable({
    data: memberData,
    columns: GenericTablecolumns(memberHeaders),
    pageSize: 10,
    pagination: true,
    sortable: true,
    selection: true
  });

  const handleSearchInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    table.setGlobalFilter(e.target.value || undefined);
  };

  const updateClubStatus = async (status: string, row: any) => {
    try {
      await apiCall(`/api/admin/clubs/${row._id}/${status}`, {
        method: 'PUT',
      });
      fetchmembers()
    } catch (error: any) {
      toast.error(`Failed to ${status} club: ${error.message}`);
    }
  }

  return (
    <div>
      <PageBreadcrumb items={[{ label: 'Member List', url: '/members' }]} />
      <div className="mb-9">
        <h2 className="mb-5">Members</h2>

        <AdvanceTableProvider {...table}>
          <div className="mb-4">
            <Row className="g-3">
              <Col xs="auto">
                <SearchBox
                  placeholder="Search members"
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

export default MemberList;
