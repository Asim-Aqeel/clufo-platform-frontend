import AdvanceTable from 'components/base/AdvanceTable';
import AdvanceTableFooter from 'components/base/AdvanceTableFooter';
import AdvanceTableProvider from 'providers/AdvanceTableProvider';
import team32 from '../../../assets/img/team/32.webp';
import { useCallback, useEffect } from 'react';
import { apiCall } from 'helpers/api';
import usePaginatedTable from 'hooks/usePaginatedTable';
import { GenericTablecolumns } from 'components/tables/genericTable';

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

const memberHeaders = {
    ['data.firstName']: 'Member',
    ['data.status']: 'Status',
    ['data.birthday']: 'Age',
    ['data.memberType']: 'Member Type',

};


const customers: Customer[] = [
    {
        avatar: team32,
        name: 'Carry Anna',
        age: '16Y',
        status: 'Active',
        position: 'unknown',
        goals: 5,
        team: 'U19-A'
    }
];

const TeamDetailList = ({subTeamId} : { subTeamId: any }) => {
    const perPage = 10;
    const fetchMembers = useCallback(async (page: number, perPage: number, sortBy?: string, order?: string) => {
        let total = 0
        if(!subTeamId) return { data: [], total}
        const sortParam = sortBy ? `&sort=${order === 'desc' ? '-' : ''}${sortBy}` : '';
        const outer_FILTERS = subTeamId ? `&outer_FILTERS=subTeamId:${subTeamId}`: ""
        const result = await apiCall(`/api/club/member?page=${page}&perPage=${perPage}${outer_FILTERS}${sortParam}`, {
            method: 'GET',
        });
        total = Number(result.headers.get('X-Total-Count')) || 0;
        return { data: result.data, total };
    }, [subTeamId]);

    // 🔁 Call refresh when filters change
    // useEffect(() => {
    //     refresh(); // this triggers the API call with new filters
    // }, [subTeamId]);

    const { table, refresh } = usePaginatedTable({
        fetchApi: fetchMembers,
        columns: GenericTablecolumns(memberHeaders),
        pageSize: perPage,
    });

    const hasData = table?.getRowModel().rows.length > 0;
    return hasData ? (
        <AdvanceTableProvider {...table}>
        <AdvanceTable tableProps={{ className: 'phoenix-table fs-9' }} />
        <AdvanceTableFooter pagination />
        </AdvanceTableProvider>
    ) : (
        <p className="text-center mt-4">No Member Added Yet.</p>
    );
};

export default TeamDetailList