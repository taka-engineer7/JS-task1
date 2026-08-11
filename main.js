let num4 = 0;
let start4;

let num3 = 0;
let start3;

let num2 = 0;
let start2;

let num1 = 0;
let start1;

$(function(){
  $("#btn1").on("click", function(){
    $("#btn1").prop("disabled", true);
    $("#btn2").prop("disabled", false);
    $("#btn3").prop("disabled", true);

    start4 = setInterval(function(){
      num4 += 1;
      if(num4 === 10){
        num4 = 0;
      }
      $("#count4").text(num4);
    },100);

    start3 = setInterval(function(){
      num3 += 1;
      if(num3 === 60){
        num3 = 0;
      }
      $("#count3").text(num3);
    }, 1000);

    start2 = setInterval(function(){
      num2 += 1;
      if(num2 === 60){
        num2 = 0;
      }
      $("#count2").text(num2);
    }, 60000);

    start1 = setInterval(function(){
      num1 += 1;
      $("#count1").text(num1);
    }, 3600000);

  });


  $("#btn2").on("click", function(){
    $("#btn1").prop("disabled", false);
    $("#btn2").prop("disabled", true);
    $("#btn3").prop("disabled", false);
    clearInterval(start4);
    clearInterval(start3);
    clearInterval(start2);
    clearInterval(start1);
  });


$("#btn3").on("click", function(){
    $("#btn3").prop("disabled", true);

    num1 = 0;
    $("#count1").text(num1);
    num2 = 0;
    $("#count2").text(num2);
    num3 = 0;
    $("#count3").text(num3);
    num4 = 0;
    $("#count4").text(num4);
});

});