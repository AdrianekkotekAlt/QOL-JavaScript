
// ==UserScript==
// @name         TikTok - Remove Login Popup
// @namespace    QOL-JavaScript
// @version      1.0
// @description  Removes TikTok's login popup and background overlay.
// @downloadURL  https://github.com/AdrianekkotekAlt/QOL-JavaScript/raw/refs/heads/main/TikTokLoginPopupRemover.user.js
// @updateURL    https://github.com/AdrianekkotekAlt/QOL-JavaScript/raw/refs/heads/main/TikTokLoginPopupRemover.user.js
// @match        https://www.tiktok.com/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
    "use strict";

    const selectors = [
        'div.css-1r8oxhk-5b89d02d--DivModalContainer',
        '#login-modal',
        '#loginModalContentContainer'
    ];

    function removeLoginPopup() {
        for (const selector of selectors) {
            document.querySelectorAll(selector).forEach(element => {
                const modal = element.closest(
                    '.css-1r8oxhk-5b89d02d--DivModalContainer'
                );

                if (modal) {
                    modal.remove();
                } else {
                    element.remove();
                }
            });
        }

        // Restore scrolling if the popup locked the page.
        document.body?.style.removeProperty("overflow");
        document.documentElement.style.removeProperty("overflow");
    }

    const observer = new MutationObserver(removeLoginPopup);

    observer.observe(document, {
        childList: true,
        subtree: true
    });

    removeLoginPopup();
})();
