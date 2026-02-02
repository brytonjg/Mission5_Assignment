// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.
$(document).ready(function () {

    $("#calculateBtn").click(function () {

        const hourlyRate = parseFloat($("#rate").val());
        const hours = parseFloat($("#hours").val());

        // Validation
        if (isNaN(hours) || hours <= 0) {
            $("#errorMessage").text("Please enter a positive number of hours.");
            $("#total").val("");
            return;
        }

        $("#errorMessage").text("");

        const total = hourlyRate * hours;
        $("#total").val(total.toFixed(2));
    });

});
