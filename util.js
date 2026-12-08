export class ListSearcher {
    constructor(list) {
        this.list = list;
    }

    test() {
        let listItems = this.list.children;
        for (const li of listItems) {
            const title = li.querySelector(".title");
            console.log(title.textContent);
        }
    }
}