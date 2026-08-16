let timer;
let starttime;
let laptime = 0;

let start4;
let start3;
let start2;
let start1;

$(function(){
  $("#btn1").on("click", function(){
    $("#btn1").prop("disabled", true);
    $("#btn2").prop("disabled", false);
    $("#btn3").prop("disabled", true);

    starttime = Date.now() - laptime;
    timer = setInterval(function(){
      laptime = Date.now() - starttime;

      start4 = Math.floor(laptime / 100) % 10;
      start3 = Math.floor(laptime / 1000) % 60;
      start2 = Math.floor(laptime / 60000) % 60;
      start1 = Math.floor(laptime / 3600000);

      $("#count4").text(start4)
      $("#count3").text(start3)
      $("#count2").text(start2)
      $("#count1").text(start1)

    }, 100)

  });


  $("#btn2").on("click", function(){
    $("#btn1").prop("disabled", false);
    $("#btn2").prop("disabled", true);
    $("#btn3").prop("disabled", false);
    clearInterval(timer);
  });


$("#btn3").on("click", function(){
    $("#btn3").prop("disabled", true);
    laptime = 0;

    $("#count1").text(0);
    $("#count2").text(0);
    $("#count3").text(0);
    $("#count4").text(0);
});

});