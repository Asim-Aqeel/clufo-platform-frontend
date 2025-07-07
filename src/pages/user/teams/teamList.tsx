
import { ColumnDef } from '@tanstack/react-table';
import AdvanceTableFooter from 'components/base/AdvanceTableFooter';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import { Row } from 'react-bootstrap';
import { useCallback, useEffect, useState } from 'react';
import TeamListToolBar from './TeamListToolBar';
import TeamsCard from './TeamCard';
import { apiCall } from 'helpers/api';
import usePaginatedTable from 'hooks/usePaginatedTable';
import { UilBox } from '@iconscout/react-unicons';
import EmptyState from 'components/base/genericNoRecords';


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

const TeamList = () => {
    const perPage = 10;
    const [expandedCardIds, setExpandedCardIds] = useState([]);

    const toggleCard = (id: any) => {
        setExpandedCardIds((prev: any) =>
            prev.includes(id) ? prev.filter((x: any) => x !== id) : [...prev, id]
        );
    };

    const fetchTeams = useCallback(async (page: number, perPage: number, sortBy?: string, order?: string) => {
        const sortParam = sortBy ? `&sort=${order === 'desc' ? '-' : ''}${sortBy}` : '';
        const result = await apiCall(`/api/club/team?page=${page}&perPage=${perPage}${sortParam}`, {
            method: 'GET',
        });
        const total = Number(result.headers.get('X-Total-Count')) || 0;
        return { data: result.data, total };
    }, []);

    // // 🔁 Call refresh when filters change
    // useEffect(() => {
    //     refresh(); // this triggers the API call with new filters
    // }, []);

    const { table, refresh } = usePaginatedTable({
        fetchApi: fetchTeams,
        columns,
        pageSize: perPage,
    });

    const hasData = table?.getRowModel().rows.length > 0;
    return (
        <AdvanceTableProvider {...table}>
            <div className="mb-9">
                <h2 className="mb-4">Team List</h2>

                {/* Toolbar */}
                <TeamListToolBar />

                {/* Team Cards */}
                {!hasData ?
                <div className='bg-white'>
                    <EmptyState
                    icon={<UilBox size={48} />}
                    message="No teams to display"
                /> 
                </div>
                : 
                <Row className="g-3">
                    {table
                        .getRowModel()
                        .rows.map(row => row.original)
                        .map((team: any) => <TeamsCard key={team._id} team={team} expandedCardIds={expandedCardIds} toggleCard={toggleCard} />)}
                </Row>}

                <AdvanceTableFooter pagination className="mt-2 pb-0" />
            </div>
        </AdvanceTableProvider>
    );
}

export default TeamList