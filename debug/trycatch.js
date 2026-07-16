try {
    let data = JSON.parse("{name:'John'}"); 
    console.log(data);
} catch (error) {
    console.error("Caught Error:", error.message);
}