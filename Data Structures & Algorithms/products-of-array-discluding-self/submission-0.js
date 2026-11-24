class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let leftproduct=[]
        let rightproduct=[]
        let outputarr=[]
        let arrlength=nums.length
        leftproduct[0]=1
        rightproduct[arrlength-1]=1
        for(let i=1;i<nums.length;i++){
           leftproduct[i]=leftproduct[i-1]*nums[i-1]
        }
        for(let j=(nums.length)-2;j>=0;j--){
           rightproduct[j]=rightproduct[j+1]*nums[j+1]
        }
        for(let k=0;k<nums.length;k++){
         outputarr[k]=leftproduct[k]*rightproduct[k]
        }
        return outputarr
    }
}
