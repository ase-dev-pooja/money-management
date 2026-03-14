import moment from 'moment';
import React, { useEffect, useState, useContext } from 'react';
import Pagination from './Paginathion';
import { Context } from './Dashboard';
import AddTransition from './AddTransition';

export const EditContext = React.createContext();

function DataList(props) {
    const { dataList, headerDate } = props
    const { setOpen } = useContext(Context);
    console.log(`dataList`, dataList)
    /**------------------------------Pagination---------------------- */
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [currentPage, setCurrentPage] = useState(1);
    const [postsPerPage] = useState(4);
    useEffect(() => {
        const fetchData = async () => {
            // console.log(`dataList`, dataList)
            setLoading(true)
            setPosts(dataList)
            setLoading(false)
        }
        fetchData();
    }, [dataList, headerDate]);

    useEffect(() => {
        setCurrentPage(1)
    }, [headerDate])
    const indexOfLastPost = currentPage * postsPerPage;
    const indexOfFirstPost = indexOfLastPost - postsPerPage;
    const currentPosts = posts?.slice(indexOfFirstPost, indexOfLastPost);
    const paginate = pageNumber => setCurrentPage(pageNumber);

    const editTransition = (element) => {
        console.log(element, 'id');
        setOpen({ open: true, edit: element });
        props.getallData && setOpen({ getData: props.getallData });
        props.calendarData && setOpen({ setData: props.calendarData });
    }
    return (
        <div>
            <AddTransition />
            <div className="daily_data">
                <ul>
                    {
                        loading
                            ? <h2>Loading...</h2>
                            : currentPosts?.map(item => (
                                // <TableRow item={item} status={item.status} />
                                <li>
                                    <table className='trans_table'>
                                        <thead>
                                            <tr>
                                                <th colSpan='4'><b>{moment(item._id).format('DD')}</b><span className="daily_day">{moment(item._id).format('ddd')}</span><span>{moment(item._id).format('YYYY.MM')}</span></th>
                                                {/* <th className="total_income">{item.totalIncome}</th>
                                            <th className="total_expense">{item.totalExpense}</th> */}

                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                item.data?.map(element =>
                                                    <tr onClick={() => editTransition(element)}>
                                                        <td>{'category' in element ?
                                                            element.category?.mainCategoryName
                                                            : 'Transfer'
                                                        }</td>
                                                        <td><span className="tr_note">{element.note}</span>{'account' in element ?
                                                            element.account?.accountGroupName
                                                            : element.from.accountGroupName + ' -> ' + element.to.accountGroupName
                                                        }</td>
                                                        <td></td>
                                                        <td className={
                                                            element.transactionType == 3 ?
                                                                'total_transfer'
                                                                : element.transactionType == 1 ? 'total_income' : 'total_expense'}>{element?.amount}</td>
                                                    </tr>
                                                )
                                            }
                                        </tbody>
                                        <tfoot>
                                            <tr>
                                                <td colSpan="2"><span className="total_label">Total :</span></td>
                                                <td className="total_income">{item.totalIncome}</td>
                                                <td className="total_expense">{item.totalExpense}</td>
                                            </tr>
                                        </tfoot>
                                    </table>
                                </li>
                            ))
                    }
                </ul>
            </div>
            {
                posts?.length > 4
                    ? <Pagination
                        postsPerPage={postsPerPage}
                        totalPosts={posts?.length}
                        paginate={paginate}
                    />
                    : ''
            }
        </div>
    )
}

export default DataList
