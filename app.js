const endDate = "2026-05-30T24:00:00";
document.getElementById("end-Date").innerText = "30 MAY 2026 12:00 PM"; 
let inputs=document.querySelectorAll("input");

function clock(){
    const end=new Date(endDate)
    const now= new Date()
    const diff=(end-now)/1000;
    if(diff<0) clearInterval(timer);
    inputs[0].value=Math.floor(diff/3600/24);//DAYS
    inputs[1].value=Math.floor(diff / 3600)%24;//HOURS
    inputs[2].value=Math.floor(diff/60)%60;//MINUTES
    inputs[3].value=Math.floor(diff)%60;//SECONDS
}
clock()
 let timer=setInterval(
    () =>{
        clock();
    },1000
)
