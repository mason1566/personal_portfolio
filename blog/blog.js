import { ListView } from "../system/ListView.js";

const lv = new ListView(posts, (li) => li.querySelector(".title").textContent);
search.addEventListener("input", () => lv.search(search.value));

function sortPosts() {
    const getTitle = (li) => li.querySelector(".title").textContent;
    const getDate = (li) => li.querySelector(".date").textContent;
    let type = sortType.selectedOptions[0].value;

    switch (type) {
        case "newest":
            lv.sortByNumericKeyDescending(getDate);
            break;
        case "oldest":
            lv.sortByNumericKeyDescending(getDate);
            lv.items.reverse();
            break;
        case "a-z":
            lv.sortByStringKeyAZ(getTitle);
            break;
        case "z-a":
            lv.sortByStringKeyAZ(getTitle);
            lv.items.reverse();
            break;
        default:
            break;
    }
    lv.refreshItems();
}

sortType.addEventListener("change", () => sortPosts());
