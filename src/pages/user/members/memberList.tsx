import { ChangeEvent } from 'react';
import { Col, Row } from 'react-bootstrap';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import SearchBox from 'components/common/SearchBox';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { apiCall } from 'helpers/api';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
import usePaginatedTable from 'hooks/usePaginatedTable';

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
  const perPage = 10;

  const fetchMembers = async (page: number, perPage: number, sortBy?: string, order?: string) => {
    const sortParam = sortBy ? `&sort=${order === 'desc' ? '-' : ''}${sortBy}` : '';
    const result = await apiCall(`/api/club/member?page=${page}&perPage=${perPage}${sortParam}`, {
      method: 'GET',
    });
    const total = Number(result.headers.get('X-Total-Count')) || 0;
    return { data: result.data, total };
  };

  const { table } = usePaginatedTable({
    fetchApi: fetchMembers,
    columns: GenericTablecolumns(memberHeaders),
    pageSize: perPage,
  });

  const handleSearchInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    table.setGlobalFilter(e.target.value || undefined);
  };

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
