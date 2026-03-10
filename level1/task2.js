function changeColor(){
document.getElementById("btn").style.backgroundColor="green";
}

var hour=new Date().getHours();

if(hour<12){
alert("Good Morning");
}
else if(hour<18){
alert("Good Afternoon");
}
else{
alert("Good Evening");
}

function addNumbers(){

var n1=parseInt(document.getElementById("num1").value);
var n2=parseInt(document.getElementById("num2").value);

var sum=n1+n2;

document.getElementById("result").innerHTML="Result: "+sum;

}