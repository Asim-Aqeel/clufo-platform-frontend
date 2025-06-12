import { useEffect, useState, ChangeEvent } from 'react';
import { Col, Row } from 'react-bootstrap';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import SearchBox from 'components/common/SearchBox';
import useAdvanceTable from 'hooks/useAdvanceTable';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { apiCall } from 'helpers/api';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';


const ClubList = () => {
  const clubHeaders = {
    name: 'Club Name',
    email: 'Email',
    status: 'Status',
    city: 'City',
    country: 'Country',
    createdAt: 'Created At',
  };

  const [clubData, setClubData] = useState([]);

  // Fetch club list from API
  useEffect(() => {
    const fetchClubs = async () => {
      try {
        const result = await apiCall('/api/admin/clubs', {
          method: 'GET',
        });
        console.log(result)
        setClubData(result || []);
      } catch (error: any) {
        console.error('Failed to fetch clubs:', error);
      }
    };

    fetchClubs();
  }, []);

  const table = useAdvanceTable({
    data: clubData,
    columns: GenericTablecolumns(clubHeaders),
    pageSize: 10,
    pagination: true,
    sortable: true,
    selection: true
  });

  const handleSearchInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    table.setGlobalFilter(e.target.value || undefined);
  };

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
