class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let outputstr=""
        for(let i=0;i<strs.length;i++){
         outputstr+=strs[i].length+"#"+strs[i]
        }
        return outputstr
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let outputarr=[]
        let j=0
        let i=0
      while(i<str.length){
        j=i
        while(str[j]!="#"){
            j++
        }
       let substringval=str.substring(i,j)
       let slicedval=str.substring(j+1,j+1+Number(substringval))
       outputarr.push(slicedval)
       i=j+1+Number(substringval)
      }
      return outputarr
    }
}
