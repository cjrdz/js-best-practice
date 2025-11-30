function first(){
    const x = 100;

    function second(){
        const y = 200;
        // From the child you can access any var in the parent, but no the other way around 
        console.log(x + y);
    };

    second();
}

first();

if(true){
    const x = 100;

    if(x === 100){
        const y = 200;
        // From the child you can access any var in the parent, but no the other way around 
        console.log(x + y);
    };
};