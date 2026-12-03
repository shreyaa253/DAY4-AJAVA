$(document).ready(function() {

    let themes = [
        {
            name: "Ocean Blue",
            heading: "#0284c7",
            background: "linear-gradient(135deg, #bae6fd, #7dd3fc)",
            button: "#0284c7",
            message: "Dive into new possibilities. Stay curious! 🌊"
        },
        {
            name: "Sunset Glow",
            heading: "#ea580c",
            background: "linear-gradient(135deg, #fed7aa, #fb923c)",
            button: "#ea580c",
            message: "Make today as beautiful as a sunset! 🌅"
        },
        {
            name: "Forest Green",
            heading: "#15803d",
            background: "linear-gradient(135deg, #bbf7d0, #86efac)",
            button: "#15803d",
            message: "Grow through what you go through! 🌿"
        },
        {
            name: "Midnight Purple",
            heading: "#9333ea",
            background: "linear-gradient(135deg, #e9d5ff, #c084fc)",
            button: "#9333ea",
            message: "Dream big and make it happen! 💜"
        }
    ];

    let currentTheme = 0;

    $("#changeBtn").click(function() {

        let theme = themes[currentTheme];

        $("h1").css("color", theme.heading);

        $("body").css("background", theme.background);

        $("button").css("background", theme.button);

        $("#message").hide().text(theme.message).fadeIn(500);

        $("#themeName").text("Current Theme: " + theme.name);

        $(".dot").css("background", theme.heading);

        currentTheme++;

        if (currentTheme >= themes.length) {
            currentTheme = 0;
        }

    });

});
