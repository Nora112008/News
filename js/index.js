const savedTheme = localStorage.getItem("newsTheme") || "light";
document.documentElement.setAttribute("data-theme", savedTheme);
$("#themeText").text(savedTheme === "dark" ? "Light Mode" : "Dark Mode");

$("#themeToggle").click(function () {
    let current = document.documentElement.getAttribute("data-theme");
    let next = current === "dark" ? "light" : "dark";
    
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("newsTheme", next);
    $("#themeText").text(next === "dark" ? "Light Mode" : "Dark Mode");
});


getData();

$("form").submit(function(e){
    e.preventDefault();
    let category = $("#Category").val(),
    search = $("#Search").val();

    getData(category, search, 1);
})
