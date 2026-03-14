import moment from "moment"

export const OnLoad = (data) => {
    return {
        type: 'GETALLDATA',
        data: data
    }
}
export const OnPrevClick = (flag, startmonth, endmonth) => {
    console.log(`startmonth,endmonth`, moment(startmonth).format('DD/MM/YYYY'), moment(endmonth).format('DD/MM/YYYY'))
    return {
        type: 'PREV',
        flag: flag,
        start: startmonth,
        end: endmonth
    }
}
export const OnNextClick = (flag, startmonth = null, endmonth = null) => {
    return {
        type: 'NEXT',
        flag: flag,
        start: startmonth,
        end: endmonth
    }
}