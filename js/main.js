
var mySearch=document.querySelector('#myInput');
var myPlace=document.getElementById('place');
var myFirstImg=document.getElementById('first-img');
var myFirstDeg=document.getElementById('first-deg');
var myFirstStatus=document.getElementById('first-status');
var mySecondImg=document.getElementById('second-img');
var mySecondBDeg=document.getElementById('secondB-deg');
var mySecondSDeg=document.getElementById('secondS-deg');
var mySecondStatus=document.getElementById('second-status');
var myThirdImg=document.getElementById('third-img');
var myThirdBDeg=document.getElementById('thirdB-deg');
var myThirdSDeg=document.getElementById('thirdS-deg');
var myThirdStatus=document.getElementById('third-status');
var secondDay=document.getElementById('secondDay');
var thirdDay=document.getElementById('thirdDay');

async function startApi(city='cairo'){
   var start= await fetch(`https://api.weatherapi.com/v1/forecast.json?key=5b4f3fbfa18e427e9db190940251409&q=${city}&days=3`);
   var sourse= await start.json();
var days=['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
var months=['January','February','March','April','May','June','July','August','September','October','November','December']
   var myDate=new Date();
   var myMonth=months[ myDate.getMonth()]; 
   var myDay=myDate.getDate();
   var myDayName=days[ myDate.getDay()];
document.getElementById('day').innerHTML=myDayName;
document.getElementById('firstSpan').innerHTML=myDay;
document.getElementById('secondSpan').innerHTML=myMonth;
secondDay.innerHTML=myDate.getDay()==6?days[0]:days[myDate.getDay()+1];
if(myDate.getDay()==5){
thirdDay.innerHTML=days[0]
} else if(myDate.getDay()==6){
thirdDay.innerHTML=days[1]
}else{
thirdDay.innerHTML=days[myDate.getDay()+2]
}
myPlace.textContent=sourse.location.name;
myFirstImg.src='https:'+sourse.forecast.forecastday[0].day.condition.icon;
myFirstDeg.textContent=sourse.current.temp_c;
myFirstStatus.textContent=sourse.current.condition.text;
mySecondImg.src='https:'+sourse.forecast.forecastday[1].day.condition.icon;
mySecondBDeg.textContent=sourse.forecast.forecastday[1].day.maxtemp_c;
mySecondSDeg.textContent=sourse.forecast.forecastday[1].day.mintemp_c;
mySecondStatus.textContent=sourse.forecast.forecastday[1].day.condition.text;
myThirdImg.src='https:'+sourse.forecast.forecastday[2].day.condition.icon;
myThirdBDeg.textContent=sourse.forecast.forecastday[2].day.maxtemp_c;
myThirdSDeg.textContent=sourse.forecast.forecastday[2].day.mintemp_c;
myThirdStatus.textContent=sourse.forecast.forecastday[2].day.condition.text;

}
startApi();

mySearch.addEventListener('input',function(e){
if(e.target.value){
startApi(e.target.value);
} 
});
























