import moment from 'moment';
import React from 'react';
import DataList from '../DataList';
import Pagination from '../Paginathion';

function Daily(props) {
    // const headerDate = useSelector(state => state.headerDate)
    const { getDailyData, headerDate } = props;

    // console.log(getDailyData);

    return (
        <>
            <DataList dataList={getDailyData} headerDate={headerDate} />
        </>
    )
}

export default Daily
