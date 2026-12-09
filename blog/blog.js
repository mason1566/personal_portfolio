class ListViewer {
    constructor(list, searchInput, sortType) {
        this.list = list;
        this.items = [...list.children]
        this.searchInput = searchInput;
        this.sortType = sortType;

        this.searchInput.addEventListener("input", () => this.search(this.searchInput.value))
        this.sortType.addEventListener("change", () => this.sort());
    }

    logItems() {
        for (const li of this.items) {
            console.log(li.querySelector(".title").textContent);
        }
    }

    appendItems() {
        this.list.append(...this.items);
    }

    sort() {

        let type = this.sortType.selectedOptions[0].value;

        switch (type) {
            case "newest":
                this.#sortByDate();
                break;
            case "oldest":
                this.#sortByDate();
                this.items.reverse();
                break;
            case "a-z":
                this.#sortByTitle();
                break;
            case "z-a":
                this.#sortByTitle();
                this.items.reverse();
                break;
            default:
                break;
        }
        this.appendItems();
    }

    #sortByDate() {
        const getDate = (item) => item.querySelector(".date").textContent;
        this.items.sort((a, b) => getDate(b) - getDate(a)); // default to descending
    }

    #sortByTitle() {
        const getTitle = (item) => item.querySelector(".title").textContent;
        this.items.sort((a, b) => getTitle(a).localeCompare(getTitle(b)));
    }

    search(text = "") {
        if (!text || text == "") {
            for (const li of this.items) {
                li.style.display = ""; // reset to default visibility
            }
        } 
        else {
            for (const li of this.items) {
                const title = li.querySelector(".title").textContent;
                if (title.toLowerCase().includes(text.toLowerCase())) li.style.display = "";
                else li.style.display = "none";
            }
        }
    }
}

const l = new ListViewer(posts, search, sortType);
// l.log();
// l.appendItems();
l.search();
l.sort();