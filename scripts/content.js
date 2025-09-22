function renderReadingTime(article) {
    //if there isnt an article found on the page, just return
    if (!article) {
        return;
    }

    const text = article.textContent;
    const wordMatchRegExp = /[^\s]+/g; //matching characters in the html page to count. 
    //this expression matches all non white space, globally
    const words = text.matchAll(wordMatchRegExp);
    //matchAll returns an iterator, convert to array to get the word count
    const wordCount = [...words].length;
    const readingTime = Math.round(wordCount / 200);
    const badge = document.createElement("p");
    //is the same styling as the publich information in an articles header
    badge.classList.add("color-secondary-text", "type--caption");
    badge.textContent = `⏱ ${readingTime} min read`;


    //API ref docs
    const heading = article.querySelector("h1");
    //use optional chaining to find the date, if it exists, otherwise return undefined
    const date = article.querySelector("time")?.parentNode;
    //using the nullish coalescing operator, return date (if its not undefined) otherwise return heading 
    (date ?? heading).insertAdjacentElement("afterend", badge);//insert badge after the date/heading element
}

//run the function using the article element in the html page
renderReadingTime(document.querySelector("article"));

//checks for new article element nodes 
const observer = new MutationObserver((mutations) => {
    for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
            if (node instanceof Element && node.tagName === "ARTICLE") {
                renderReadingTime(node);
            }
        }
    }
})
// https://developer.chrome.com/ is a SPA (Single Page Application) so can
// update the address bar and render new content without reloading. Our content
// script won't be reinjected when this happens, so we need to watch for
// changes to the content.


//trigger oberver whenever a child of the devsite-content element is added or removed
observer.observe(document.querySelector('devsite-content'), {
    childList: true //watch for changes to the child nodes of the devsite-content element
});