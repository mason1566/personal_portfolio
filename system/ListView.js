class ListView {
    constructor(list, getKeyFunc) {
        this.list = list;
        this.items = [...list.children];
        this.getKey = (li) => getKeyFunc(li);

        // this.searchInput.addEventListener("input", () => this.search(this.searchInput.value));
    };

    _appendItems() {
        this.list.append(...this.items);
    };

    sortByStringKeyAZ(getKeyFunc) {
        this.items.sort((a, b) => getKeyFunc(a).localeCompare(getKeyFunc(b)));
    }

    sortByNumericKeyDescending(getKeyFunc) {
        this.items.sort((a, b) => getKeyFunc(a) - getKeyFunc(b));
    }

    search(text = "") {
        if (!text || text == "") {
            for (const li of this.items) {
                li.style.display = ""; // reset to default visibility
            }
            return;
        }

        for (const li of this.items) {
            const key = this.getKey(key);
            if (key.toLowerCase().includes(text.toLowerCase())) li.style.display = "";
            else li.style.display = "none";
        }
    };
}