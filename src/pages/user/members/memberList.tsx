  import { ChangeEvent, useState, useEffect, useCallback } from 'react';
  import { Card, Col, Form, Row, Spinner } from 'react-bootstrap';
  import PageBreadcrumb from 'components/common/PageBreadcrumb';
  import SearchBox from 'components/common/SearchBox';
  import AdvanceTableProvider from 'providers/AdvanceTableProvider';
  import { apiCall } from 'helpers/api';
  import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
  import usePaginatedTable from 'hooks/usePaginatedTable';
  import { UilApps, UilBox, UilEdit, UilEye, UilFilter, UilListUl, UilPen, UilPercentage, UilTrash, UilUser } from '@iconscout/react-unicons';
  import { Button } from 'react-bootstrap';
  import { useNavigate } from 'react-router-dom';
  import { useModal } from 'hooks/useModal';
  import { GenericModal } from 'hooks/genericModal';
  import toast from 'react-hot-toast';
import Loader from 'components/base/GenericLoader';
import GenericLoader from 'components/base/GenericLoader';
import EmptyState from 'components/base/genericNoRecords';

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
    // ['data.aymentStatus']: 'Payment Status',
    ['data.memberType']: 'Member Type',
    createdAt: 'Created At',
  };

  const MemberList = () => {
    const perPage = 10;
    const navigate = useNavigate();
    const [loader,setLoader] = useState(true)

    const [teamCategory, setTeamCategory] = useState('');
    const [selectedMember, setSelectedMember] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(true);
    const { isOpen, open, close } = useModal();
    const [selectedRow, setSelectedRow] = useState(null as any);
    const [hasNoRecord,setHasNoRecord] = useState(false)
    const [represhPage,setRefreshPage] = useState(false)
    const [subTeams, setSubTeams] = useState([]);


    const fetchMembers = useCallback( async (page: number, perPage: number, sortBy?: string, order?: string) => {
      let query = `/api/club/member?page=${page}&perPage=${perPage}`;

      if (sortBy) query += `&sort=${order === 'desc' ? '-' : ''}${sortBy}`;
      if (teamCategory) query += `&outer_FILTERS=subTeamId:${teamCategory}`;
      if (selectedMember) query += `&filters=memberType:${selectedMember}`;

      const result = await apiCall(query, { method: 'GET' });
      setLoader(false)
      const total = Number(result.headers.get('X-Total-Count')) || 0;
      setHasNoRecord(result&&result.data.length==0)
      const updatedData = Array.isArray(result?.data)
    ? result.data.map(record => ({
        ...record,
        data: {
          ...record.data,
          memberParentId: record.memberParentId ?? null,
        },
      }))
    : [];
    
      return { data: updatedData, total };
    }, [searchTerm, teamCategory, selectedMember] );

    const memberProfile=(a:any,row:any)=>{
      console.warn(row,"testing")
    navigate('/members/profile', {

        // state: { selectedMember : row?.data },
          state: { _id: row._id, selectedMember: row?.data }
      });
    }

    const editMemberProfile = (a:any,row: any) => {
      console.warn("memberParentrrr",row)
    navigate('/members/create-member', {
      state: { _id: row._id, data: row?.data }
    });
  };

    const deleteMember = (_e: any, row: any) => {
      console.warn(row,"deletedRow")
      setSelectedRow(row);
      open();
    }

    useEffect(() => {
      getSubTeams()
    }, [])
    
    const getSubTeams = async () => {
      try{
        const result = await apiCall(`/api/club/sub-team`,{ method: 'GET' });
        setSubTeams(result.data)
      }catch(err){
        console.error(err)
      }
    }
  const handleDelete = async()=>{
  setLoader(true)
    const url = `/api/club/member/${selectedRow?._id}`
          
        const method = 'DELETE'
     
        try {
          await apiCall(url, { method });
          setLoader(false)
          setRefreshPage(!represhPage)
          toast.success(
            'Member Deleted successfully!'
          );
          // optionally navigate or reset
        } catch (err: any) {
          toast.error(err.message);
        }
      };
      



    const actions = [
      {
        label: 'Approve',
        icon:UilEye,
        onClick: (row: any) => memberProfile('edit', row),
        className: 'btn-outline-primary',
        
      },
      {
        label: 'Reject',
        icon:UilEdit,
        onClick: (row: any) => editMemberProfile('reject', row),
        className: 'btn-outline-warning',
      },
      {
        label: 'Reject',
        icon:UilTrash,
        onClick: (row: any) => deleteMember('reject', row),
        className: 'btn-outline-danger',
      },
    ];

    const { table, refresh  } = usePaginatedTable({
      fetchApi: fetchMembers,
      columns: GenericTablecolumns(memberHeaders,actions),
      pageSize: perPage,
      
    });

    // 🔁 Call refresh when filters change
  // useEffect(() => {
  //     refresh();
  //   }, [teamCategory, selectedMember, searchTerm,represhPage]);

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

   if(loader){
      return (
       <GenericLoader message="Fetching Members "/>
      )
    }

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
                          {subTeams.length?subTeams?.map((team: any) => (
                            <option key={team._id} value={team._id}>
                              {team.data.publicDisplayName}
                            </option>
                          )):<option value="">No Data</option>}

                        </Form.Select>
                      </Col>

                      <Col style={{ minWidth: 180 }}>
                        <Form.Select
                          aria-label="Select Member"
                          value={selectedMember}
                          onChange={(e) => setSelectedMember(e.target.value)}
                        >
                          <option value="">Select Member</option>
                        <option value="honorer">Honorer player</option>
                        <option value="active">Active</option>
                        <option value="staff">staff</option>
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
                        <option value="staff">staff</option>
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

             <div className="px-4 px-lg-6 bg-body-emphasis border-top border-bottom border-translucent position-relative top-1"
            style={{ marginLeft: '5px', marginRight: '5px' }}
          >
             {hasNoRecord?<EmptyState
          icon={<UilBox size={48} />}
          message="No members to display"
        />: <GenericTable />} 
            </div>
          </AdvanceTableProvider>

        <GenericModal
          show={isOpen}
          onClose={close}
          title="Member Deletion"
          backdrop="static"
          keyboard={false}
          confirmText="Yes, Delete"
          onConfirm={() => {
            handleDelete()
            close();
          }}
        >

          <h4>
      {`Are you sure you want to delete ${selectedRow?.data.firstName} ${selectedRow?.data?.lastName}
      from your member list? `}
          </h4>
        </GenericModal>
        </div>
      </div>
    );
  };

  export default MemberList;
