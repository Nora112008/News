if (localStorage.getItem("newsTheme") === "dark") {
    $("html").addClass("dark-mode");
    $("#themeText").text("Light Mode");
}

$("#themeToggle").on("click", function () {
    $("html").toggleClass("dark-mode");
    let isDark = $("html").hasClass("dark-mode");

    localStorage.setItem("newsTheme", isDark ? "dark" : "light");
    $("#themeText").text(isDark ? "Light Mode" : "Dark Mode");
});


getData();

$("form").submit(function(e){
    e.preventDefault();
    let category = $("#Category").val(),
    search = $("#Search").val();

    getData(category, search, 1);
})
