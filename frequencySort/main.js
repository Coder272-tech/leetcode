frequencySort = function(s) {
	var dictionary = [];
	
	for (var i=0;i<=s.length-1;i++) {
		dictionary[s[i]] = (dictionary[s[i]] === undefined) ? 1 : dictionary[s[i]] + 1;
	}
	
	var sorted = Object.entries(dictionary).sort( ([,a],[,b]) => b - a);
	
	var retStr = "";
	
	for (var i=0; i <= sorted.length - 1; i++) {
		retStr = retStr + sorted[i][0].repeat(sorted[i][1]);
	}
	
	return retStr;
}



input = "tree";

console.log(frequencySort(input));



