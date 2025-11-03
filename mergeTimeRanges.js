/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */


const mergeTimeRanges = (ranges, threshold) => {
    ranges = sortRanges(ranges);
    const res = [];
    let i =0;
    if(ranges.length===1)return ranges
    while(i<ranges.length-1){
        let tempRes = ranges[i];
        let flag = false
        while(i<ranges.length-1 && tempRes[1]+threshold >= ranges[i+1][0]){
            tempRes[1] = Math.max(tempRes[1],ranges[i+1][1] )
            i++;
            flag = true
        
        }
        res.push(tempRes)

        if(i===ranges.length-2){
            res.push(ranges[i+1])
            return res;
        }
        i++;
    }
    return res
}

const sortRanges = (ranges)=>{
    for(let i=0 ;i<ranges.length; i++){
        for(let j=i+1; j<ranges.length; j++){
            if(ranges[i][0]>ranges[j][0]){
                let temp = ranges[i]
                ranges[i] = ranges[j];
                ranges[j] = temp
            }
        }
    }
    return ranges
}

module.exports = {
	mergeTimeRanges
}