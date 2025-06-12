import { ColumnDef } from '@tanstack/react-table';
import AdvanceTable from 'components/base/AdvanceTable';
import AdvanceTableFooter from 'components/base/AdvanceTableFooter';
import Avatar from 'components/base/Avatar';
import useAdvanceTable from 'hooks/useAdvanceTable';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import team32 from '../../../assets/img/team/32.webp';
import team35 from '../../../assets/img/team/35.webp';
import team57 from '../../../assets/img/team/57.webp';
import team58 from '../../../assets/img/team/58.webp';
import team59 from '../../../assets/img/team/59.webp';
import team31 from '../../../assets/img/team/31.webp';
import team33 from '../../../assets/img/team/33.webp';
import team34 from '../../../assets/img/team/34.webp';
import team29 from '../../../assets/img/team/29.webp';
import team3 from '../../../assets/img/team/3.webp';
import team25 from '../../../assets/img/team/25.webp';
import Badge from 'components/base/Badge';
import FeatherIcon from 'feather-icons-react';
import { Button } from 'react-bootstrap';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';

type Customer = {
    avatar?: string;
    name: string;
    age: string;               // e.g. "16Y", "15Y"
    status: 'Active' | 'Inactive';
    position: string;          // e.g. "unknown"
    goals: number;             // e.g. 1, 5, etc.
    team: string;              // e.g. "U19-A"
    placeholder?: boolean;
};


const customersTablecolumns: ColumnDef<Customer>[] = [
    {
        accessorKey: 'name',
        header: 'Name',
        cell: ({ row: { original } }) => {
            const { name, avatar } = original;
            return (
                <div
                    // to="/apps/e-commerce/admin/customer-details"
                    className="d-flex align-items-center text-body-emphasis"
                >
                    <Avatar src={avatar} size="m" />
                    <p className="mb-0 ms-3 fw-bold">{name}</p>
                </div>
            );
        },
        meta: {
            headerProps: { style: { width: '30%' }, className: 'pe- ps-0' },
            cellProps: { className: 'py-0 pe-5 ps-0 white-space-nowrap' }
        }
    },
    {
        accessorKey: 'age',
        header: 'Age',
        // cell: ({ row: { original } }) => {
        //     const { email } = original;
        //     return (
        //         <Link to={`mailto:${email}`} className="fw-semibold">
        //             {email}
        //         </Link>
        //     );
        // },
        meta: {
            headerProps: { style: { width: '10%' }, className: 'pe-5 ps-1' },
            cellProps: { className: 'pe-5 ps-1' }
        }
    },
    {
        accessorKey: 'status',
        header: 'Stats',
        cell: ({ row: { original } }) => {
            const { status } = original;
            return (
                <Badge
                    bg={status == "Active" ? "success" : "warning"}
                    variant="phoenix"
                    iconPosition="end"
                    className="fs-10"
                    icon={<FeatherIcon icon={status == "Active" ? "check" : "clock"} size={12} className="ms-1" />}
                >
                    {status}
                </Badge>
            );
        },
        meta: {
            headerProps: { style: { width: '10%' }, className: 'text-end px-1' },
            cellProps: { className: 'fw-semibold text-body-highlight text-end px-1' }
        }
    },
    {
        accessorKey: 'position',
        header: 'Position',
        // cell: ({ row: { original } }) => currencyFormat(original.totalSpent),
        meta: {
            headerProps: { style: { width: '10%' }, className: 'text-end ps-3 pe-1' },
            cellProps: { className: 'text-body-tertiary text-end px-1' }
        }
    },
    {
        accessorKey: 'goals',
        header: 'Goals',
        meta: {
            headerProps: { style: { width: '10%' }, className: 'ps-7' },
            cellProps: { className: 'ps-7 text-body-highlight white-space-nowrap' }
        }
    },
    {
        accessorKey: 'team',
        header: 'Team',
        meta: {
            headerProps: { style: { width: '5%' }, className: 'text-end px-1' },
            cellProps: { className: 'text-body-tertiary text-end px-1' }
        }
    },
    {
        accessorKey: '',
        header: 'Actions',
        cell: ({ row: { original } }) => {

            return (
                <>
                    <Button
                        size="sm"
                        variant="link"
                        className="text-body-quaternary text-body-tertiary-hover "
                    >
                        <FontAwesomeIcon icon={faTrash} />
                    </Button>
                    <Button
                        size="sm"
                        variant="link"
                        className="text-body-quaternary text-body-tertiary-hover "
                    >
                        <FontAwesomeIcon icon={faTrash} />
                    </Button>
                    <Button
                        size="sm"
                        variant="link"
                        className="text-body-quaternary text-body-tertiary-hover "
                    >
                        <FontAwesomeIcon icon={faTrash} />
                    </Button>
                </>

            );
        },
        meta: {
            headerProps: {
                style: { width: '10%', minWidth: 150 },
                className: 'text-end'
            },
            cellProps: { className: 'text-body-tertiary text-end pe-0' }
        }
    }
];

const customers: Customer[] = [
    {
        avatar: team32,
        name: 'Carry Anna',
        age: '16Y',
        status: 'Active',
        position: 'unknown',
        goals: 5,
        team: 'U19-A'
    },
    {
        name: 'Milind Mikuja',
        placeholder: true,
        age: '15Y',
        status: 'Inactive',
        position: 'unknown',
        goals: 4,
        team: 'U19-B'
    },
    {
        avatar: team35,
        name: 'Stanly Drinkwater',
        age: '16Y',
        status: 'Active',
        position: 'unknown',
        goals: 3,
        team: 'U19-A'
    },
    {
        avatar: team57,
        name: 'Josef Stravinsky',
        age: '17Y',
        status: 'Active',
        position: 'unknown',
        goals: 1,
        team: 'U19-C'
    },
    {
        avatar: team58,
        name: 'Igor Borvibson',
        age: '16Y',
        status: 'Inactive',
        position: 'unknown',
        goals: 2,
        team: 'U19-B'
    },
    {
        avatar: team59,
        name: 'Katerina Karenin',
        age: '15Y',
        status: 'Active',
        position: 'unknown',
        goals: 5,
        team: 'U19-A'
    },
    {
        name: 'Roy Anderson',
        age: '17Y',
        status: 'Inactive',
        position: 'unknown',
        goals: 3,
        team: 'U19-C'
    },
    {
        avatar: team31,
        name: 'Martina Scorcese',
        age: '16Y',
        status: 'Active',
        position: 'unknown',
        goals: 4,
        team: 'U19-A'
    },
    {
        avatar: team33,
        name: 'Luis Bunuel',
        age: '16Y',
        status: 'Inactive',
        position: 'unknown',
        goals: 1,
        team: 'U19-B'
    },
    {
        avatar: team34,
        name: 'Jean Renoir',
        age: '15Y',
        status: 'Active',
        position: 'unknown',
        goals: 2,
        team: 'U19-C'
    },
    {
        avatar: team29,
        name: 'Ricky Antony',
        age: '16Y',
        status: 'Inactive',
        position: 'unknown',
        goals: 3,
        team: 'U19-A'
    },
    {
        avatar: team3,
        name: 'Emma Watson',
        age: '17Y',
        status: 'Active',
        position: 'unknown',
        goals: 5,
        team: 'U19-B'
    },
    {
        name: 'Jennifer Schramm',
        placeholder: true,
        age: '15Y',
        status: 'Inactive',
        position: 'unknown',
        goals: 2,
        team: 'U19-C'
    },
    {
        avatar: team32,
        name: 'Raymond Mims',
        age: '16Y',
        status: 'Active',
        position: 'unknown',
        goals: 1,
        team: 'U19-B'
    },
    {
        avatar: team25,
        name: 'Michael Jenkins',
        age: '17Y',
        status: 'Active',
        position: 'unknown',
        goals: 4,
        team: 'U19-A'
    }
];

const TeamDetailList = () => {
    const table = useAdvanceTable({
        data: customers,
        columns: customersTablecolumns,
        pageSize: 10,
        pagination: true,
        sortable: true,
        // selection: true
    });

    return (
        <AdvanceTableProvider {...table}>
            <AdvanceTable tableProps={{ className: 'phoenix-table fs-9' }} />
            <AdvanceTableFooter pagination />
        </AdvanceTableProvider>

    )
}

export default TeamDetailList