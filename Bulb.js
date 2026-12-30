 let isOn = false;

 const Bulb=document.getElementById("bulb");
 const btn=document.getElementById("Togglebtn");

 btn.addEventListener("click", function(){
 if(isOn){
    Bulb.src="lightbulb-OFF.png";
    btn.innerText="Turn ON";
    isOn=false;
 } else{
    Bulb.src="lightbulb-ONN.png";
    btn.innerText="Turn OFF";
    isOn=true;
 }
 });
