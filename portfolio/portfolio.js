class Tab {
    constructor(radio, content) {
        this.radio = radio;
        this.content = content;
    }
}

class TabGroup {
    tabs;
    constructor() {
        this.tabs = [];
    }

    attachTab(radio, content) {
        const tab = new Tab(radio, content);
        this.tabs.push(tab);

        tab.radio.addEventListener("change", () => {
            this.updateScreen();
        });

        this.updateScreen();
    }

    updateScreen() {
        this.tabs.forEach(t => {
            t.content.style.display = (t.radio.checked) ? "" : "none";
        });
    }
}

const tg = new TabGroup();
tg.attachTab(programmingTab, programmingPosts);
tg.attachTab(musicTab, musicPosts);
tg.attachTab(artTab, artPosts);