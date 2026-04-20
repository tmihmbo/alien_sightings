$(function () {

  // ======================
  // DATEPICKER
  // ======================
  $("#datepicker").datepicker();

  // ======================
  // RADIO BUTTONS (UI STYLE)
  // ======================
  $("input[name='alien']").checkboxradio();

  // ======================
  // WEIGHT SLIDER
  // ======================
  $("#weightSlider").slider({
    min: 0,
    max: 1000,
    value: 250,
    slide: function (event, ui) {
      $("#weightValue").text(ui.value + " lbs");
    }
  });

  // ======================
  // HEIGHT SLIDER
  // ======================
  $("#heightSlider").slider({
    min: 0,
    max: 20,
    value: 6,
    step: 0.1,
    slide: function (event, ui) {
      $("#heightValue").text(ui.value + " ft");
    }
  });

  // ======================
  // SPINNERS
  // ======================
  $("#eyes").spinner({ min: 0, max: 20 });
  $("#arms").spinner({ min: 0, max: 20 });
  $("#legs").spinner({ min: 0, max: 20 });

  // ======================
  // COLOR SLIDER
  // ======================
  $("#colorSlider").slider({
    min: 0,
    max: 360,
    value: 120,
    slide: function (event, ui) {
      $("#colorSwatch").css("background-color", "hsl(" + ui.value + ", 100%, 50%)");
    }
  });

  // ======================
  // DIALOG
  // ======================
  $("#dialog").dialog({
    autoOpen: false,
    modal: true,
    show: { effect: "fade", duration: 300 },
    hide: { effect: "fade", duration: 300 }
  });

  // ======================
  // SUBMIT BUTTON
  // ======================
  $("#submitBtn").click(function () {

    const report = {
      date: $("#datepicker").val(),
      alienType: $("input[name='alien']:checked").attr("id"),
      weight: $("#weightSlider").slider("value"),
      height: $("#heightSlider").slider("value"),
      eyes: $("#eyes").spinner("value"),
      arms: $("#arms").spinner("value"),
      legs: $("#legs").spinner("value"),
      color: $("#colorSwatch").css("background-color")
    };

    $("#results").text(JSON.stringify(report, null, 2));

    $("#dialog").dialog("open");
  });

});