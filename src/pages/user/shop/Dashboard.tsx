import { ChangeEvent, useState, useEffect, useCallback } from 'react';
import { Card, Col, Form, Row, Spinner, Table, } from 'react-bootstrap';
import { StarFill, Star as StarOutline } from 'react-bootstrap-icons';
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
import { ArrowUpRight, Eye } from 'react-feather';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { MdInventory2, MdTrendingUp, MdAttachMoney, MdLocalShipping } from 'react-icons/md';



const data = [
    { day: 'Mon', inStoreSales: 1024, onlineSales: 1000 },
    { day: 'Tue', inStoreSales: 23000, onlineSales: 18000 },
    { day: 'Wed', inStoreSales: 29000, onlineSales: 22000 },
    { day: 'Thu', inStoreSales: 19000, onlineSales: 2400 },
    { day: 'Fri', inStoreSales: 21000, onlineSales: 13000 },
    { day: 'Sat', inStoreSales: 8000, onlineSales: 25000 },
    { day: 'Sun', inStoreSales: 15000, onlineSales: 17000, },
];

// const cards = [
//     {
//         icon: '📦',
//         iconBg: '#EAE6FF',
//         title: 'New',
//         subtitle: 'Orders',
//         value: '358',
//         change: '+12% vs Last Month',
//         color: '#12B76A'
//     }, {
//         icon: '🏠',
//         iconBg: '#FEFBE8',
//         title: 'Total',
//         subtitle: 'Sales',
//         value: '£ 3.32k',
//         change: '+12% vs Last Month',
//         color: '#12B76A'
//     }, {
//         icon: '🧾',
//         iconBg: '#FDF2F8',
//         title: 'Total',
//         subtitle: 'Revenue',
//         value: '£ 3.32k',
//         change: '+12% vs Last Quarter',
//         color: '#12B76A'
//     }, {
//         icon: '📦',
//         iconBg: '#F3F0FF',
//         title: 'Pending',
//         subtitle: 'Orders',
//         value: '56',
//         link: 'View All Orders →',
//         linkColor: '#2E90FA'
//     }
// ];

const cards = [
  {
    icon: <MdInventory2 size={50} color="#7A5BF5" />,
    iconBg: '#EAE6FF',
    title: 'New',
    subtitle: 'Orders',
    value: '358',
    change: '+12% vs Last Month',
    color: '#12B76A'
  },
  {
    icon: <MdTrendingUp size={50} color="#C5A10F" />,
    iconBg: '#FEFBE8',
    title: 'Total',
    subtitle: 'Sales',
    value: '£ 3.32k',
    change: '+12% vs Last Month',
    color: '#12B76A'
  },
  {
    icon: <MdAttachMoney size={50} color="#D63384" />,
    iconBg: '#FDF2F8',
    title: 'Total',
    subtitle: 'Revenue',
    value: '£ 3.32k',
    change: '+12% vs Last Quarter',
    color: '#12B76A'
  },
  {
    icon: <MdLocalShipping size={50} color="#7A5BF5" />,
    iconBg: '#F3F0FF',
    title: 'Pending',
    subtitle: 'Orders',
    value: '56',
    link: 'View All Orders →',
    linkColor: '#2E90FA'
  }
];

const crmHeaders = {
    ['data.name']: 'Name',
    ['data.email']: 'Email',
    ['data.type']: 'Type',
    ['data.status']: 'Status',
    ['data.createdAt']: 'Created At'
}

const topProducts = [
    {
        id: 1,
        image: 'https://randomuser.me/api/portraits/men/32.jpg',
        name: 'Mens Tshirt',
        category: 'Clothing',
        price: '$125.00',
        rating: 3,
        reviews: 19,
    },
    {
        id: 2,
        image: 'https://randomuser.me/api/portraits/men/44.jpg',
        name: 'Mens Tshirt',
        category: 'Clothing',
        price: '$125.00',
        rating: 2,
        reviews: 14,
    },
    {
        id: 3,
        image: 'https://randomuser.me/api/portraits/women/22.jpg',
        name: 'Mens Tshirt',
        category: 'Clothing',
        price: '$125.00',
        rating: 5,
        reviews: 33,
    },
    {
        id: 4,
        image: 'https://via.placeholder.com/40/ccff00/000000?text=S',
        name: 'Mens Tshirt',
        category: 'Clothing',
        price: '$125.00',
        rating: 5,
        reviews: 24,
    },
    {
        id: 5,
        image: 'https://via.placeholder.com/40/111111/ffffff?text=T',
        name: 'Mens Tshirt',
        category: 'Clothing',
        price: '$125.00',
        rating: 4,
        reviews: 55,
    },
   
];

const lowStockProducts = [
    {
        id: 1,
        name: 'Mens Tshirt',
        category: 'Clothing',
        image: '/images/m1.png',
        stock: 'Out of Stock',
        stockCount: 0,
    },
    {
        id: 2,
        name: 'Mens Tshirt',
        category: 'Clothing',
        image: '/images/m2.png',
        stock: '07 in Stock',
        stockCount: 7,
    },
    {
        id: 3,
        name: 'Mens Tshirt',
        category: 'Clothing',
        image: '/images/m3.png',
        stock: '08 in Stock',
        stockCount: 8,
    },
    {
        id: 4,
        name: 'Mens Tshirt',
        category: 'Clothing',
        image: '/images/m4.png',
        stock: '10 in Stock',
        stockCount: 10,
    },
    {
        id: 5,
        name: 'Mens Tshirt',
        category: 'Clothing',
        image: '/images/m5.png',
        stock: '30 in Stock',
        stockCount: 30,
    },
];

const DashboardLayout = () => {

    const perPage = 10;
    const navigate = useNavigate();
    const [selectedRow, setSelectedRow] = useState(null as any);
    const [typeFilter, setTypeFilter] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const [searchTerm, setSearchTerm] = useState('');
    const [showFilters, setShowFilters] = useState(true);
    const { isOpen, open, close } = useModal();
    const [hasNoRecord, setHasNoRecord] = useState(false);
    const [refreshPage, setRefreshPage] = useState(false);

    const actions = [
        {
            label: 'Approve',
            icon: UilEye,
            onClick: (row: any) => memberProfile('edit', row),
            className: 'btn-outline-primary',

        },
        {
            label: 'Reject',
            icon: UilEdit,
            onClick: (row: any) => editMemberProfile('reject', row),
            className: 'btn-outline-warning',
        },
        {
            label: 'Reject',
            icon: UilTrash,
            onClick: (row: any) => deleteMember('reject', row),
            className: 'btn-outline-danger',
        },
    ];

    const memberProfile = (a: any, row: any) => {
        console.warn(row, "testing")
        navigate('/members/profile', {

            // state: { selectedMember : row?.data },
            state: { _id: row._id, selectedMember: row?.data }
        });
    }

    const editMemberProfile = (a: any, row: any) => {
        console.warn("memberParentrrr", row)
        navigate('/members/create-member', {
            state: { _id: row._id, data: row?.data }
        });
    };

    const deleteMember = (_e: any, row: any) => {
        console.warn(row, "deletedRow")
        setSelectedRow(row);
        open();
    }
    const fetchCrm = useCallback(async (page: number, perPage: number, sortBy?: string, order?: string) => {
        let query = `/api/club/crm?page=${page}&perPage=${perPage}`;
        if (sortBy) query += `&sort=${order === 'desc' ? '-' : ''}${sortBy}`;
        if (searchTerm) query += `&search=${searchTerm}`;
        if (typeFilter) query += `&type=${typeFilter}`;
        if (statusFilter) query += `&status=${statusFilter}`;

        const result = await apiCall(query, { method: 'GET' });
        //   setLoader(false)

        const total = Number(result.headers.get('X-Total-Count')) || 0;
        setHasNoRecord(result && result.data.length == 0)

        const updatedData = Array.isArray(result?.data)
            ? result.data.map(record => ({
                ...record,
            }))
            : [];

        return { data: updatedData, total };
    }, [searchTerm, typeFilter, statusFilter]);


    const { table, refresh } = usePaginatedTable({
        fetchApi: fetchCrm,
        columns: GenericTablecolumns(crmHeaders, actions),
        pageSize: perPage
    });

    const renderStars = (count: number) => {
        return (
            <>
                {[...Array(5)].map((_, i) =>
                    i < count ? (
                        <StarFill key={i} className="text-warning me-1" size={14} />
                    ) : (
                        <StarOutline key={i} className="text-secondary me-1" size={14} />
                    )
                )}
            </>
        );
    };

    return (
        <div className="p-4">
            <h1 className="text-2xl font-bold mb-5">Shop Dashboard</h1>
            {/* Row 1 - Stats Cards */}
            <Row className="mb-4">
                {cards.map((card, idx) => (
                    <Col md={3} key={idx}>
                        <Card className="shadow-sm rounded-lg border-0">
                            <Card.Body>
                                <div className="d-flex align-items-center mb-3">
                                    <div
                                        className="d-flex align-items-center justify-content-center rounded-circle"
                                        style={{
                                            width: 50,
                                            height: 50,
                                            backgroundColor: card.iconBg,
                                        }}
                                    >
                                        {card.icon}
                                    </div>
                                    <div className="ms-4">
                                        <div className="text-muted small">{card.title}</div>
                                        <div className="fw-medium">{card.subtitle}</div>
                                    </div>
                                </div>
                                <h3 className="fw-60 mb-2">{card.value}</h3>
                                {card.change ? (
                                    <div className="text-muted small">
                                        <span style={{ color: card.color }} className="me-1">
                                            <ArrowUpRight size={20} /> {card.change.split(' ')[0]}
                                        </span>
                                        {card.change.replace(/^(\+?[\d%]+)\s/, '')}
                                    </div>
                                ) : card.link ? (
                                    <div className="small" style={{ color: card.linkColor, fontWeight: 500 }}>
                                        {card.link}
                                    </div>
                                ) : null}
                            </Card.Body>
                        </Card>
                    </Col>
                ))}
            </Row>

            {/* Row 2 - Charts */}
            <Row>
                <Col md={6}>
                    <Card style={{ height: '500px' }}>
                        <Card.Body>
                            <Card.Title><h2>Repeat Customer Rate</h2></Card.Title>
                            <ResponsiveContainer width="100%" height="80%">
                                <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                    {/* <defs>
                                        <linearGradient id="purpleGradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#8e44ec" stopOpacity={0.4} />
                                            <stop offset="100%" stopColor="#8e44ec" stopOpacity={0} />
                                        </linearGradient>
                                    </defs> */}
                                    <XAxis dataKey="day" />
                                    <YAxis tickFormatter={(value) => `£${value / 1000}k`} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: '#fff',
                                            borderRadius: '10px',
                                            border: 'none',
                                            boxShadow: '0 4px 10px rgba(0, 0, 0, 0.15)',
                                        }}
                                        formatter={(value: number) => [`£${value.toLocaleString()}`, '']}
                                        labelFormatter={(label: string) => `${label} June`}
                                    />
                                    <Line
                                        type="monotone"
                                        dataKey="onlineSales"
                                        stroke="#8e44ec"
                                        strokeWidth={6}
                                        fill="url(#purpleGradient)"
                                        dot={false}
                                        activeDot={{ r: 6 }}
                                    />
                                </LineChart>
                            </ResponsiveContainer>
                        </Card.Body>
                    </Card>
                </Col>


                <Col md={6}>
                    <Card style={{ height: '500px' }}>
                        <Card.Body>
                            <Card.Title><h2>Sales Report</h2></Card.Title>
                            <ResponsiveContainer width="100%" height="80%">
                                <BarChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                                    <XAxis dataKey="day" />
                                    <YAxis
                                        tickFormatter={(value) => `£${value / 1000}k`}
                                    />
                                    <Tooltip
                                        formatter={(value: number) => [`£${value.toLocaleString()}`, 'Sales']}
                                    />
                                    <Bar dataKey="inStoreSales" stackId="sales" fill="#00BCD4" />
                                    <Bar dataKey="onlineSales" stackId="sales" fill="#673AB7" />
                                </BarChart>
                            </ResponsiveContainer>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>


            {/* Row 3 - Table Cards */}

            <Row className="mt-5 mb-4">
                <Col md={12}>
                    <Card className="shadow-sm rounded-lg border-0">
                        <Card.Body>
                            <Card.Title>
                                <h2 className="mb-4">Recent Orders</h2>
                            </Card.Title>

                            <AdvanceTableProvider {...table}>
                                <div className="mb-4">
                                    <Row className="g-3 align-items-center flex-wrap">
                                        {/* Search/Filters if needed */}
                                    </Row>
                                </div>

                                <div
                                    className="bg-body-emphasis border-top border-bottom border-translucent"
                                // style={{ overflowX: 'auto' }}
                                >
                                    <div style={{ minWidth: '1000px' }}>
                                        {hasNoRecord ? (
                                            <EmptyState icon={<UilBox size={48} />} message="No CRM records to display" />
                                        ) : (
                                            <GenericTable />
                                        )}
                                    </div>
                                </div>
                            </AdvanceTableProvider>
                        </Card.Body>
                    </Card>
                </Col>
            </Row>

            <Row className="g-4">
                {/* Top 5 Selling Product */}
                <Col lg={6}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            <div className="d-flex justify-content-between mb-3">
                                <Card.Title>
                                    <h2 className="mb-1">Top 5 Selling Product</h2>
                                </Card.Title>
                                <a href="#" className="text-primary text-decoration-none">View All →</a>
                            </div>

                            <Table responsive className="align-middle mb-0">
                                <thead style={{ backgroundColor: '#f1f1f1' }}>
                                    <tr className="text-dark fw-semibold">
                                        <th >Product</th>
                                        <th>Price</th>
                                        <th>Rating</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {topProducts.map(product => (
                                        <tr key={product.id} className="align-middle border-bottom">
                                            <td className="d-flex align-items-center gap-2 py-3">
                                                <img
                                                    src={product.image}
                                                    alt="Product"
                                                    width={40}
                                                    height={40}
                                                    className="rounded"
                                                />
                                                <div>
                                                    <div className="fw-semibold">{product.name}</div>
                                                    <small className="text-muted">{product.category}</small>
                                                </div>
                                            </td>
                                            <td className="fw-semibold">{product.price}</td>
                                            <td>
                                                <div className="d-flex align-items-center">
                                                    <span className="me-1 text-warning fw-semibold">{product.rating.toFixed(1)}</span>
                                                    {renderStars(product.rating)}
                                                    <small className="text-muted ms-2">({product.reviews})</small>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>

                {/* Low Stock Product */}
                <Col lg={6}>
                    <Card className="h-100 shadow-sm">
                        <Card.Body>
                            {/* Header */}
                            <div className="d-flex justify-content-between mb-3">
                                <Card.Title>
                                    <h2 className="mb-1">Low Stock Product</h2>
                                </Card.Title>
                                <a href="#" className="text-primary text-decoration-none">
                                    View All →
                                </a>
                            </div>

                            {/* Table */}
                            <Table responsive className="align-middle mb-0">
                                <thead style={{ backgroundColor: '#f1f1f1' }}>
                                    <tr className="text-dark fw-semibold">
                                        <th>Product</th>
                                        <th>Stock</th>
                                        <th></th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {lowStockProducts.map(product => (
                                        <tr key={product.id}>
                                            {/* Product Info */}
                                            <td className="d-flex align-items-center gap-2">
                                                <img
                                                    src={product.image}
                                                    alt="Product"
                                                    width={40}
                                                    height={40}
                                                    style={{ objectFit: 'cover', borderRadius: 4 }}
                                                />
                                                <div>
                                                    <div className="fw-semibold">{product.name}</div>
                                                    <div className="text-muted lg">{product.category}</div>
                                                </div>
                                            </td>

                                            {/* Stock Info */}
                                            <td>
                                                <div className="d-flex align-items-center gap-2">
                                                    {/* Progress Bar */}
                                                    <div
                                                        style={{
                                                            flexGrow: 1,
                                                            height: 6,
                                                            backgroundColor: '#ddd',
                                                            borderRadius: 10,
                                                            position: 'relative',
                                                            minWidth: 60,
                                                            maxWidth: 100,
                                                        }}
                                                    >
                                                        {product.stockCount > 0 && (
                                                            <div
                                                                style={{
                                                                    width: `${Math.min(product.stockCount, 30) * (100 / 30)}%`,
                                                                    height: '100%',
                                                                    backgroundColor: '#f66',
                                                                    borderRadius: 10,
                                                                }}
                                                            ></div>
                                                        )}
                                                    </div>
                                                    {/* Text */}
                                                    <span className="text-muted small ms-2">
                                                        {product.stock}
                                                    </span>
                                                </div>
                                            </td>

                                            {/* Eye Button */}
                                            <td>
                                                <div
                                                    style={{
                                                        width: 30,
                                                        height: 30,
                                                        borderRadius: '50%',
                                                        border: '2px solid #bbb',
                                                        display: 'flex',
                                                        alignItems: 'center',
                                                        justifyContent: 'center',
                                                        cursor: 'pointer',
                                                    }}
                                                >
                                                    <Eye size={16} />
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </Table>
                        </Card.Body>
                    </Card>
                </Col>

            </Row>



        </div>
    );
};

export default DashboardLayout;

