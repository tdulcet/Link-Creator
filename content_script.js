"use strict";

// communication type
const CONTENT = "content";

browser.runtime.onMessage.addListener((message) => {
	if (message.type !== CONTENT) {
		return;
	}

	// rel=canonical
	const links = document.querySelectorAll("link[rel=shortlink][href],link[rel=shorturl][href]");

	const response = {
		type: CONTENT,
		links: Array.from(links, (link) => link.href)
	};
	// console.log(response);

	return Promise.resolve(response);
});
