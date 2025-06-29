import { ChangeEvent, useState, useEffect, useCallback } from 'react';
import { Card, Col, Form, Row, Modal, Button } from 'react-bootstrap';
import SearchBox from 'components/common/SearchBox';
import { apiCall } from 'helpers/api';
import { UilUser, UilBox } from '@iconscout/react-unicons';
import GenericLoader from 'components/base/GenericLoader';
import EmptyState from 'components/base/genericNoRecords';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
import usePaginatedTable from 'hooks/usePaginatedTable';

export type Member = {
  _id: string;
  data: {
    firstName: string;
    lastName: string;
    email: string;
    memberType: string;
    playerTeam?: string;
    createdAt?: string;
  };
};

interface MemberSelectModalProps {
  show: boolean;
  onClose: () => void;
  onSelect: (members: Member[]) => void;
  teamId: string,
  lowerBD: string,
  upperBD: string
}

const MemberSelectModal = ({ show, onClose, onSelect, teamId, lowerBD, upperBD }: MemberSelectModalProps) => {
  const perPage = 3;
  const [loader, setLoader] = useState(true);
  const [teamCategory, setTeamCategory] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [hasNoRecord, setHasNoRecord] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const memberHeaders = {
    ['data.firstName']: 'Member',
    ['data.email']: 'Email',
    ['data.memberType']: 'Member Type',
  };

  const fetchMembers = useCallback(async (page: number, perPage: number, sortBy?: string, order?: string) => {
    let query = `/api/club/member?page=${page}&perPage=${perPage}`;
    query += `&filters=memberType:active`
    if(lowerBD && upperBD){
      query += `&filters_RANGE=birthday:[${lowerBD},${upperBD}]`
    }
    if (sortBy) query += `&sort=${order === 'desc' ? '-' : ''}${sortBy}`;

    if(teamId){
    const result = await apiCall(query, { method: 'GET' });
        setLoader(false)
        const total = Number(result.headers.get('X-Total-Count')) || 0;
        setHasNoRecord(result && result.data.length == 0)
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
    }
    return { data: [], total: 0 };
    
  }, [teamId]);

  const { table, refresh } = usePaginatedTable({
    fetchApi: fetchMembers,
    columns: GenericTablecolumns(memberHeaders),
    pageSize: perPage,
  });

  useEffect(() => {
    refresh();
  }, [teamId]);

  const handleSearchInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value);
  };

  const handleSubmit = () => {
    // Get selected rows from the table
    const selectedRows = table.getSelectedRowModel().rows;
    const selectedMembers = selectedRows.map(row => row.original);
    onSelect(selectedMembers);
    onClose();
  };

  if (loader) {
    return (
      <Modal show={show} onHide={onClose} centered size="lg">
        <Modal.Body className="text-center py-5">
          <GenericLoader message="Loading members..." />
        </Modal.Body>
      </Modal>
    );
  }

  return (
    <Modal show={show} onHide={onClose} centered size="lg">
      <Modal.Header closeButton>
        <Modal.Title>Select Team Members</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        {hasNoRecord ? (
          <EmptyState
            icon={<UilUser size={48} />}
            message="No members found"
          />
        ) : (
          <div className="table-responsive">
            <AdvanceTableProvider {...table}>
              <div className="mb-4">
                <Card className="p-3">
                  <Row className=" align-items-center flex-wrap">
                    <Col style={{ minWidth: 300 }}>
                      <SearchBox
                        style={{ width: '90%' }}
                        size="sm"
                        placeholder="Search members"
                        onChange={handleSearchInputChange}
                      />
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
                      </div>
                    </Col>
                  </Row>
                </Card>
              </div>

              <div className="">
                {hasNoRecord ? <EmptyState
                  icon={<UilBox size={48} />}
                  message="No members to display"
                /> : <GenericTable />}
              </div>
            </AdvanceTableProvider>
          </div>
        )}
      </Modal.Body>

      <Modal.Footer>
        <Button variant="outline-secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          variant="primary"
          onClick={handleSubmit}
          disabled={!table.getSelectedRowModel().rows.length}
        >
          Add Selected Members ({table.getSelectedRowModel().rows.length})
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default MemberSelectModal;