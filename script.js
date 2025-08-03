const accessKey = "Vc56vvI9o1a07SnT7vhfLPU44VLEn9wCNDzb2IHjkbU";


const searchForm = document.getElementById("search-form");
const searchBox = document.getElementById("search-box");
const searchResult = document.getElementById("search-result");
const showMoreBtn = document.getElementById("show-more-btn");

let keyword = "";
let page = 1;

async function searchImages(){
    keyword = searchBox.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${keyword}&client_id=${accessKey}&per_page=12`;


    const resposne = await fetch(url);
    const data = await resposne.json();

    if(page === 1){
        searchResult.innerHTML = "";
    }

    // console.log(data);

    const results = data.results;

    results.map((result) => {
        const images = document.createElement("img");
        images.src = result.urls.small;

        const imagesLink = document.createElement("a");
        imagesLink.href + result.links.html;
        imagesLink.target = "_blank";
        
        imagesLink.appendChild(images);
        searchResult.appendChild(imagesLink);
    })

    showMoreBtn.style.display = "block";
}


searchForm.addEventListener("submit", (e) => {
    e.preventDefault();
    page = 1;

    searchImages();

})

showMoreBtn.addEventListener("click", ()=> {
    page++;
    searchImages();
})