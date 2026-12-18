// ==UserScript==
// @name         Reddit - Bypass Mature Content Posts Without Login
// @namespace    QOL-JavaScript
// @version      1.2
// @description  Copies to clipboard the src of the video on any Reddit post even Mature Content only (HAVE TO BE LOGGED OUT example: incognito session)
// @downloadURL  https://github.com/AdrianekkotekAlt/QOL-JavaScript/raw/refs/heads/main/BypassMatureContentPostsWithoutLogin.user.js
// @updateURL    https://github.com/AdrianekkotekAlt/QOL-JavaScript/raw/refs/heads/main/BypassMatureContentPostsWithoutLogin.user.js
// @match        https://www.reddit.com/*
// @run-at       document-idle
// @grant        GM_setClipboard
// ==/UserScript==

(function () {
    "use strict";

    let alreadyCopied = false;

    function inspectPlayer() {
        if (alreadyCopied) return;

        for (const player of document.querySelectorAll("shreddit-player")) {
            const source = player.getAttribute("src");
            const preview = player.getAttribute("preview");

            if (!source || !preview) continue;

            alreadyCopied = true;
            GM_setClipboard(source);

            console.log("Reddit player source copied to clipboard.");
            return;
        }
    }

    inspectPlayer();

    new MutationObserver(inspectPlayer).observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["src", "preview"]
    });
})();
