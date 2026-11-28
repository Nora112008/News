async function getData(category = "business", search = "",page = 1){
    let parameters = new URLSearchParams({
        category: category,
        q : search ,
        from: "2026-10-28",
        sortBy: "publishedAt",
        apiKey: "4d158be3dc36492eb9955d1687cb5e5c",
        pageSize: 10,
        page: page
    });


    let response = await fetch(`https://newsapi.org/v2/top-headlines?${parameters.toString()}`);
    let myData = await response.json();
    console.log(myData);
    showData(myData, page);
}

let currentPageArticles = [];
let shownCount = 0;

function showData(data, currentPage) {
    let numberOfPages = Math.ceil((data.totalResults || 0) / 9),
        $dataContainer = $("#Data .row");

    currentPageArticles = data.articles || [];
    shownCount = 0;
    $dataContainer.html("");

    if (currentPageArticles.length > 0) {
        renderMoreInPage();
        $("nav .pagination").html(preparePagination(currentPage, numberOfPages));
    } else {
        $dataContainer.html(`
            <div class="col-12 text-center py-5">
                <h5 class="mb-2">No articles found</h5>
                <p style="color: var(--text-muted);">Try changing the category or searching with different keywords.</p>
            </div>
        `);
        $("nav .pagination").html("");
    }
}

function renderMoreInPage() {
    let $dataContainer = $("#Data .row");
    let nextThree = currentPageArticles.slice(shownCount, shownCount + 3);

    nextThree.forEach(function (item, index) {
        let $card = $(cardComponent(item)).addClass("card-hidden");
        $dataContainer.append($card);

        setTimeout(function () {
            $card.removeClass("card-hidden").addClass("card-visible");
        }, index * 250);
    });

    shownCount += nextThree.length;
}

$(window).on("scroll", function () {
    if ($(window).scrollTop() + $(window).height() >= $(document).height() - 100) {
        if (shownCount < currentPageArticles.length) {
            renderMoreInPage();
        }
    }
});

function preparePagination(currentPage, totalPages){
    let lis = `<li class="page-item ${(currentPage == 1)? 'disabled': ''}"><a class="page-link" onclick="paginate(${(currentPage > 1)? (currentPage - 1): 1})">Previous</a></li>`;

    for(let i = 1; i <= totalPages; i++){
        lis += `<li class="page-item ${(currentPage == i)? 'active': ''}"><a class="page-link" onclick="paginate(${i})">${i}</a></li>`;
    }
    
    lis += `<li class="page-item ${(currentPage == totalPages)? 'disabled': ''}"><a class="page-link" onclick="paginate(${(currentPage < totalPages)? (currentPage + 1): totalPages })">Next</a></li>`;

    return lis;
}

function cardComponent(item) {
    let activeCategory = $("#Category").val() || "News";
    let formattedDate = item.publishedAt 
        ? new Date(item.publishedAt).toLocaleDateString("en-US", { month: "short", day: "numeric" }) 
        : "Recent";

    return `
    <div class="col-sm-6 col-lg-4 mb-4">
        <div class="glow-card">
            <div class="card-img-box">
                <img src="${item.urlToImage ?? '../image/default.png'}" onerror="this.src='../image/default.png'" alt="News">
            </div>
            <div class="card-content">
                <span class="badge-pill">${activeCategory}</span>
                <h5 class="card-heading">${item.title ? (item.title.length > 60 ? item.title.slice(0, 60) + "..." : item.title) : "Untitled Article"}</h5>
                <p class="card-summary">${item.description ? (item.description.length > 115 ? item.description.slice(0, 115) + "..." : item.description) : "Click below to read the full story from the original source."}</p>
                <div class="card-bottom">
                    <span class="publish-date">• ${formattedDate}</span>
                    <a href="${item.url}" target="_blank" class="story-link">Read Story <i class="fa-solid fa-angles-right"></i></a>
                </div>
            </div>
        </div>
    </div>
    `;
}
function paginate(pageNumber){
    window.scrollTo({top:0, behavior: "instant"})
    let category = $("#Category").val(),
    search = $("#Search").val();

    getData(category, search, pageNumber)
}