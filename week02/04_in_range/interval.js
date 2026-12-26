function inRange(toCheck, start, end) {
    if (start > end) {
        let temp = start;
        start = end;
        end = temp;
    }
    if (toCheck < start) {
        return -1;
    }
    if (toCheck > end) {
        return 1;
    }
    return 0;

}

module.exports = inRange
