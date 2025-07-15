import { ChangeEvent, useState, useEffect, useCallback } from 'react';
import { Card, Col, Form, Row, Spinner } from 'react-bootstrap';
import PageBreadcrumb from 'components/common/PageBreadcrumb';
import SearchBox from 'components/common/SearchBox';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { apiCall } from 'helpers/api';
import GenericTable, { GenericTablecolumns } from 'components/tables/genericTable';
import usePaginatedTable from 'hooks/usePaginatedTable';
import { UilApps, UilBox, UilEdit, UilEye, UilFilter, UilListUl, UilPen, UilPercentage, UilPlus, UilTrash, UilUser } from '@iconscout/react-unicons';
import { Button } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useModal } from 'hooks/useModal';
import { GenericModal } from 'hooks/genericModal';
import toast from 'react-hot-toast';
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
    ['data.title']: 'Title',
    ['data.author']: 'Author',
    ['data.status']: 'Status',
    ['data.category']: 'Category',
    ['data.date']: 'Date',
    createdAt: 'Created At',
};

const PostList = () => {
    const perPage = 10;
    const navigate = useNavigate();
    const [loader, setLoader] = useState(true)

    const [searchTerm, setSearchTerm] = useState('');
    const { isOpen, open, close } = useModal();
    const [selectedRow, setSelectedRow] = useState(null as any);
    const [hasNoRecord, setHasNoRecord] = useState(false)
    const [represhPage, setRefreshPage] = useState(false)
    const [subTeams, setSubTeams] = useState([]);


    const fetchPosts = useCallback(async (page: number, perPage: number, sortBy?: string, order?: string) => {
        let query = `/api/club/w-post?page=${page}&perPage=${perPage}`;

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
    }, [searchTerm]);


    const viewPaymentMethod = (a: any, row: any) => {
        navigate('/wordpress/posts/add', {
            state: { _id: row._id, gateway: row.gateway, status: row.status, ...row?.data, viewOnly: true }
        });
    }

    const editPaymentMethod = (_e: any, row: any) => {
        navigate('/wordpress/posts/add', {
            state: { _id: row._id, gateway: row.gateway, status: row.status, ...row?.data }
        });
    };

    const deleteMember = (_e: any, row: any) => {
        setSelectedRow(row);
        open();
    }

    const handleDelete = async () => {
        setLoader(true)
        const url = `/api/club/payment-method/${selectedRow?._id}`
        const method = 'DELETE'

        try {
            await apiCall(url, { method });
            setLoader(false)
            refresh();
            toast.success('Payment Method Deleted successfully!');
            // optionally navigate or reset
        } catch (err: any) {
            toast.error(err.message);
        }
    };

    const actions = [
        {
            label: 'View',
            icon: UilEye,
            onClick: (row: any) => viewPaymentMethod('edit', row),
            className: 'btn-outline-primary',

        },
        {
            label: 'Edit',
            icon: UilEdit,
            onClick: (row: any) => editPaymentMethod('reject', row),
            className: 'btn-outline-warning',
        },
        {
            label: 'Delete',
            icon: UilTrash,
            onClick: (row: any) => deleteMember('reject', row),
            className: 'btn-outline-danger',
        },
    ];

    const { table, refresh } = usePaginatedTable({
        fetchApi: fetchPosts,
        columns: GenericTablecolumns(memberHeaders, actions),
        pageSize: perPage,

    });

    const handleSearchInputChange = (e: ChangeEvent<HTMLInputElement>) => {
        const value = e.target.value || '';
        setSearchTerm(value);
        table.setGlobalFilter(value);
    };


    if (loader) {
        return (
            <GenericLoader message="Fetching Posts " />
        )
    }

    const syncPost = async () => {
        try {
        const result = await apiCall(`/api/club/w-post/sync`, { method: 'GET' });
        if(result.data.success) {
            toast.success('Posts synced successfully');
            refresh();
        }else{
            toast.error('Failed to sync posts');
        }
        }catch (error) {
            toast.error('Failed to sync posts');
        }
    }

    return (
        <div>
            <PageBreadcrumb items={[{ label: 'Post List', url: '/wordpress/posts/list' }]} />
            <div className="mb-9">
                <h2 className="mb-5">Posts</h2>
                <AdvanceTableProvider {...table}>
                    <div className="mb-4">
                        <Card className="p-3">
                            <Row className="align-items-center justify-content-between flex-wrap g-3">
                                <Col xs={12} md="auto" className="flex-grow-1">
                                    <SearchBox
                                        style={{ width: '100%', maxWidth: 300 }}
                                        size="sm"
                                        placeholder="Search posts"
                                        onChange={handleSearchInputChange}
                                    />
                                </Col>

                                <Col xs={12} md="auto" className="d-flex justify-content-end gap-2">
                                    <Button
                                        className="d-flex align-items-center"
                                        variant="outline-primary"
                                        onClick={syncPost}
                                    >
                                        <UilPlus size="16" className="me-1" />
                                        Sync
                                    </Button>
                                    <Button
                                        className="d-flex align-items-center"
                                        variant="outline-primary"
                                        onClick={() => navigate('/wordpress/posts/add')}
                                    >
                                        <UilPlus size="16" className="me-1" />
                                        Add Posts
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
                            message="No posts to display"
                        /> : <GenericTable />}
                    </div>
                </AdvanceTableProvider>

                <GenericModal
                    show={isOpen}
                    onClose={close}
                    title="Post Deletion"
                    backdrop="static"
                    keyboard={false}
                    confirmText="Yes, Delete"
                    onConfirm={() => {
                        handleDelete()
                        close();
                    }}
                >

                    <h4>
                        {`Are you sure you want to delete ${selectedRow?.data.title} from your list and Wordpress? `}
                    </h4>
                </GenericModal>
            </div>
        </div>
    );
};

export default PostList;
