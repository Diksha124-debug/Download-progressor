let count = 0;
let second = 5;//total time to complete the process
let interval = setInterval(()=>
    
{
    if(count<=99)
    {
        count++;
        document.querySelector(".progress-bar").style.width = `${count}%`;
        document.querySelector(".percentage").textContent= `${count}%`;


    }
    else{
         clearInterval(interval);
         document.querySelector("h3").textContent = "Downloaded";

    }
   
},(second*1000)/100) 
//we want to complete the download in 5sec 

//auto hide progress bar
setTimeout(()=>
{
    document.querySelector(".download-box").style.display= 'none';


},(second+3)*1000)