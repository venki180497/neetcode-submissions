class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        let rows={}
        let columns={}
        let boxes={}
        for(let i=0;i<board.length;i++){
            for(let j=0;j<board[i].length;j++){
                if(!rows[i]){
                    rows[i]=[]
                }
                if(board[i][j]!=="."&&rows[i].includes(board[i][j])){
                    return false
                }
                rows[i].push(board[i][j])
                if(!columns[j]){
                    columns[j]=[]
                }
                if(board[i][j]!=="."&&columns[j].includes(board[i][j])){
                    return false
                }
                columns[j].push(board[i][j])
                let boxindex=(Math.floor(i/3))*3+Math.floor(j/3)
                 if(!boxes[boxindex]){
                   boxes[boxindex]=[]
                }
                if(board[i][j]!=="." &&boxes[boxindex].includes(board[i][j])){
                    return false
                }
                boxes[boxindex].push(board[i][j])

            }
             
        }
        return true
    }
}
