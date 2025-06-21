import { ChangeEvent, useState, useEffect, useCallback } from 'react';
import { Card, Col, Form, Row } from 'react-bootstrap';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import SearchBox from 'components/common/SearchBox';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { apiCall } from 'helpers/api';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
import usePaginatedTable from 'hooks/usePaginatedTable';
import { UilApps, UilEdit, UilEye, UilFilter, UilListUl, UilPen, UilPercentage, UilTrash, UilUser } from '@iconscout/react-unicons';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';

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
  const navigate = useNavigate();

  const [teamCategory, setTeamCategory] = useState('');
  const [selectedMember, setSelectedMember] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilters, setShowFilters] = useState(true);

  const fetchMembers = useCallback( async (page: number, perPage: number, sortBy?: string, order?: string) => {
    let query = `/api/club/member?page=${page}&perPage=${perPage}`;

    if (sortBy) query += `&sort=${order === 'desc' ? '-' : ''}${sortBy}`;
    if (searchTerm) query += `&search=${searchTerm}`;
    if (teamCategory) query += `&teamCategory=${teamCategory}`;
    if (selectedMember) query += `&member=${selectedMember}`;

    const result = await apiCall(query, { method: 'GET' });
    const total = Number(result.headers.get('X-Total-Count')) || 0;
    return { data: result.data, total };
  }, [searchTerm, teamCategory, selectedMember] );

  const memberProfile=(a:any,row:any)=>{
    console.warn(row,"testing")
   navigate('/members/profile', {
      state: { selectedMember : row.data },
    });
  }

    const updateClubStatus=(a:any,b:any)=>{

  }

  const actions = [
    {
      label: 'Approve',
      icon:UilEye,
      onClick: (row: any) => memberProfile('approve', row),
      className: 'btn-outline-primary',
      
    },
    {
      label: 'Reject',
      icon:UilEdit,
      onClick: (row: any) => updateClubStatus('reject', row),
      className: 'btn-outline-warning',
    },
    {
      label: 'Reject',
      icon:UilTrash,
      onClick: (row: any) => updateClubStatus('reject', row),
      className: 'btn-outline-danger',
    },
  ];

  const { table, refresh  } = usePaginatedTable({
    fetchApi: fetchMembers,
    columns: GenericTablecolumns(memberHeaders,actions),
    pageSize: perPage,
    
  });

  // 🔁 Call refresh when filters change
  useEffect(() => {
    refresh(); // this triggers the API call with new filters
  }, [teamCategory, selectedMember]);

  const handleSearchInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value || '';
    setSearchTerm(value);
    table.setGlobalFilter(value);
  };

  const handleCreateMemberRedirect = (value: string) => {
    navigate('/members/create-member', {
      state: { memberType: value },
    });
  };

  return (
    <div>
      <PageBreadcrumb items={[{ label: 'Member List', url: '/members' }]} />
      <div className="mb-9">
        <h2 className="mb-5">Members</h2>
        <AdvanceTableProvider {...table}>
          <div className="mb-4">
            <Card className="p-3">
              <Row className="g-3 align-items-center flex-wrap">
                <Col style={{ minWidth: 200 }}>
                  <SearchBox
                    style={{ width: '90%' }}
                    size="sm"
                    placeholder="Search members"
                    onChange={handleSearchInputChange}
                  />
                </Col>

                {showFilters && (
                  <>
                    <Col style={{ minWidth: 180 }}>
                      <Form.Select
                        aria-label="Team category"
                        value={teamCategory}
                        onChange={(e) => setTeamCategory(e.target.value)}
                      >
                        <option value="">Team category</option>
                        <option value="Sub Team A">Sub Team A</option>
                        <option value="Sub Team B">Sub Team B</option>
                        <option value="Sub Team C">Sub Team C</option>
                      </Form.Select>
                    </Col>

                    <Col style={{ minWidth: 180 }}>
                      <Form.Select
                        aria-label="Select Member"
                        value={selectedMember}
                        onChange={(e) => setSelectedMember(e.target.value)}
                      >
                        <option value="">Select Member</option>
                          <option value="">Create Member</option>
                      <option value="honorer">Honorer player</option>
                      <option value="active">Active</option>
                      <option value="sponsor">Sponsor</option>
                      </Form.Select>
                    </Col>
                  </>
                )}

                <Col style={{ minWidth: 180 }}>
                  <Button
                    variant="outline-primary"
                    className="w-100 d-flex align-items-center justify-content-center"
                    onClick={() => setShowFilters(!showFilters)}
                  >
                    <UilFilter size="16" className="me-1" />
                    {showFilters ? 'Hide Filters' : 'Show Filters'}
                  </Button>
                </Col>

                <Col style={{ minWidth: 180 }}>
                  <div className="position-relative">
                    <UilUser
                      size="18"
                      className="position-absolute"
                      style={{
                        left: 12,
                        top: '50%',
                        transform: 'translateY(-50%)',
                        zIndex: 2,
                        pointerEvents: 'none',
                        color: '#fff',
                      }}
                    />
                    <Form.Select
                      className="ps-5 dme-2 ps-6 custom-select-trigger"
                      onChange={(e) => {
                        const value = e.target.value;
                        if (value !== '') handleCreateMemberRedirect(value);
                      }}
                    >
                      <option value="">Create Member</option>
                      <option value="honorer">Honorer player</option>
                      <option value="active">Active</option>
                      <option value="sponsor">Sponsor</option>
                    </Form.Select>
                  </div>
                </Col>

                <Col xs="auto" className="d-flex gap-2">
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

          <div className="mx-n4 px-4 mx-lg-n6 px-lg-6 bg-body-emphasis border-top border-bottom border-translucent position-relative top-1">
            <GenericTable />
          </div>
        </AdvanceTableProvider>
      </div>
    </div>
  );
};

export default MemberList;
