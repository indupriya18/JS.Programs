let n1 = 0 , n2 =1 , nextterm;
console.log(n1);
console.log(n2);
for (let i = 1; i <= 10 ; i++){
    nextterm = n1 + n2;
    console.log(nextterm);
    n1 = n2;
    n2 = nextterm;
}