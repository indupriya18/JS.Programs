function getduplicatearr(arr){
    const duplicatearr = [];
    const seen = new Set ();
    const added = new Set ();
     
    for( let index = 0; index < arr.length; index++){
        if (seen.has(arr[index]) && !added.has(arr[index])){
            duplicatearr.push(arr[index]);
            added.add(arr[index]);
        }else{
            seen.add(arr[index]);
        }
    }
    return duplicatearr;
}
const data = [12,30,44,12,56,56,0,67]
console.log(getduplicatearr(data));



