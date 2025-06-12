
import { ColumnDef } from '@tanstack/react-table';
import AdvanceTableFooter from 'components/base/AdvanceTableFooter';
import useAdvanceTable from 'hooks/useAdvanceTable';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { Row } from 'react-bootstrap';
import { useState } from 'react';
import TeamListToolBar from './TeamListToolBar';
import TeamsCard from './TeamCard';


interface Team {
    id: number;
    title: string;
    subTitle: string;
    priority: {
        label: string;
        type: string;
    };
    reportsby: string;
    category: string;
    date: string;
}
const columns: ColumnDef<Team>[] = [];
const teams: Team[] = [
    {
        id: 1,
        title: "Under 19 Male",
        subTitle: "Youth male division",
        priority: { label: "High", type: "Urgent" },
        reportsby: "Coach John",
        category: "Youth",
        date: "2025-06-10"
    },
    {
        id: 2,
        title: "Under 19 Female",
        subTitle: "Youth female division",
        priority: { label: "Medium", type: "Normal" },
        reportsby: "Coach Alice",
        category: "Youth",
        date: "2025-06-10"
    },
    {
        id: 3,
        title: "Male Team",
        subTitle: "Senior male athletes",
        priority: { label: "High", type: "Critical" },
        reportsby: "Coach Mike",
        category: "Senior",
        date: "2025-06-11"
    },
    {
        id: 4,
        title: "Female Team",
        subTitle: "Senior female athletes",
        priority: { label: "High", type: "Critical" },
        reportsby: "Coach Sarah",
        category: "Senior",
        date: "2025-06-11"
    },
    {
        id: 5,
        title: "Senior Team",
        subTitle: "All senior level players",
        priority: { label: "Low", type: "Routine" },
        reportsby: "Manager Tom",
        category: "Senior",
        date: "2025-06-09"
    },
    {
        id: 6,
        title: "Junior Team",
        subTitle: "Beginner level team",
        priority: { label: "Medium", type: "Normal" },
        reportsby: "Coach Emma",
        category: "Junior",
        date: "2025-06-08"
    },
    {
        id: 7,
        title: "Mixed Doubles",
        subTitle: "Co-ed team for doubles",
        priority: { label: "Medium", type: "Normal" },
        reportsby: "Coach David",
        category: "Mixed",
        date: "2025-06-07"
    }
];



const TeamList = () => {
    const [expandedCardIds, setExpandedCardIds] = useState([]);

    const toggleCard = (id: any) => {
        setExpandedCardIds((prev: any) =>
            prev.includes(id) ? prev.filter((x: any) => x !== id) : [...prev, id]
        );
    };

    const table = useAdvanceTable<Team>({
        data: teams,
        columns,
        pageSize: 5,
        pagination: true,
        sortable: true
    });


    return (
        <AdvanceTableProvider {...table}>
            <div className="mb-9">
                <h2 className="mb-4">Team List</h2>

                {/* Toolbar */}
                <TeamListToolBar />

                {/* Team Cards */}
                <Row className="g-3">
                    {table
                        .getRowModel()
                        .rows.map(row => row.original)
                        .map(team => <TeamsCard  key={team.id} team={team} expandedCardIds={expandedCardIds} toggleCard={toggleCard} />)}
                </Row>
                <AdvanceTableFooter pagination className="mt-2 pb-0" />
            </div>
        </AdvanceTableProvider>
    );
}

export default TeamList