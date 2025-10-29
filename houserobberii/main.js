/*

Example 1:

Input: nums = [2,3,2]
Output: 3
Explanation: You cannot rob house 1 (money = 2) and then rob house 3 (money = 2), because they are adjacent houses.
Example 2:

Input: nums = [1,2,3,1]
Output: 4
Explanation: Rob house 1 (money = 1) and then rob house 3 (money = 3).
Total amount you can rob = 1 + 3 = 4.
Example 3:

Input: nums = [1,2,3]
Output: 3

*/



var rob_linear = function(houses) {
	if (houses.length === 0) {
		return 0;
	}
	if (houses.length === 1) {
		return houses[0];
	}
	
	prev2 = 0;
	prev1 = houses[0];
	
	for (i = 1; i <= houses.length - 1;i++) {
		current = Math.max(prev1, prev2 + houses[i]);
		prev2 = prev1;
		prev1 = current
	}
	
	return prev1;
	
}


var rob = function(nums) {
	var n = nums.length;
	
	if (n === 0) {
		return 0;
	}
	if (n === 1) {
		return nums[0];
	}
	
	// Case 1: Exclude last house
	var case1 = rob_linear(nums.slice(0,nums.length-1));
	
	// Case 2: Exclude first house
	var case2 = rob_linear(nums.slice(1,nums.length));
	
	return Math.max(case1,case2);
}

nums = [4,11,1,6,2,9,7,9];
//console.log(Math.max(3,7));

var output = rob(nums);
console.log(output);

