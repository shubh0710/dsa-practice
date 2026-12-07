/**
 * @param {number[][]} matrix
 * @return {number[]}
 */
var spiralOrder = function (matrix) {
    const resultArr = [];
    let topWall = 0;
    let rightWall = matrix[0].length - 1;
    let bottomWall = matrix.length - 1;
    let leftWall = 0;

    while (topWall <= bottomWall && leftWall <= rightWall) {
        for (let i = leftWall; i <= rightWall; i++) {
            resultArr.push(matrix[topWall][i]);
        }
        topWall += 1;

        for (let i = topWall; i <= bottomWall; i++) {
            resultArr.push(matrix[i][rightWall]);
        }
        rightWall -= 1;

        if (topWall <= bottomWall) {
            for (let i = rightWall; i >= leftWall; i--) {
                resultArr.push(matrix[bottomWall][i]);
            }
            bottomWall -= 1;
        }

        if (leftWall <= rightWall) {
            for (let i = bottomWall; i >= topWall; i--) {
                resultArr.push(matrix[i][leftWall]);
            }
            leftWall += 1;
        }
    }

    return resultArr;
};