import moment from 'moment';

const allData = {
    headerDate: {
        start: moment(new Date()),
        end: moment(new Date()),
    },
    flag: 'monthly',
    allTransitionData: []
}
const Reducer = (state = allData, action) => {

    switch (action.type) {
        case 'GETALLDATA':
            return { ...state, allTransitionData: action.data }

        case 'PREV':
            return action.flag == 0
                ? { ...state, headerDate: { ...state.headerDate, start: moment(state.headerDate.start).subtract(1, 'month'), end: moment(state.headerDate.start).subtract(1, 'month') } }
                : action.flag == 1
                    ? { ...state, headerDate: { ...state.headerDate, start: moment(state.headerDate.start).subtract(1, 'years'), end: moment(state.headerDate.start).subtract(1, 'years') } }
                    : action.flag == 2
                        ? { ...state, headerDate: { ...state.headerDate, start: moment(action.start), end: moment(action.end) } }
                        : state

        case 'NEXT':
            return action.flag == 0
                ? { ...state, headerDate: { ...state.headerDate, start: moment(state.headerDate.start).add(1, 'month'), end: moment(state.headerDate.start).add(1, 'month') } }
                : action.flag == 1
                    ? { ...state, headerDate: { ...state.headerDate, start: moment(state.headerDate.start).add(1, 'years'), end: moment(state.headerDate.start).add(1, 'years') } }
                    : action.flag == 2
                        ? { ...state, headerDate: { ...state.headerDate, start: moment(action.start), end: moment(action.end) } }
                        : state
        default:
            return state
    }
}

export default Reducer