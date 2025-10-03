

{
    const dis = document.getElementById("display");
    const incre = document.getElementById("increment");
    const decre = document.getElementById("decrement");
    const res = document.getElementById("rest");

    let count = 0;
    dis.innerHTML = count;
    
    incre.addEventListener("click", () => {
        count++;
        dis.innerHTML = count;
    });
    
    decre.addEventListener("click", () => {
        if(count>0)
        count--;
        dis.innerHTML = count;
    });

    res.addEventListener("click", () => {
        
        count = 0;
        dis.innerHTML = count;
    });



}