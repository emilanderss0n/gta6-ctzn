const header = document.querySelector(".site-header");
const row = header.querySelector(".header-inner");
const menu = header.querySelector(".site-menu");
let measured = 0;

// Shows the links in one row when they fit, and behind the menu button when they don't.
function fitMenu() {
	const space = row.clientWidth;
	if (!header.classList.contains("is-wide") && space <= measured) return;
	measured = space;
	const wasOpen = menu.matches(":popover-open");
	header.classList.add("is-measuring", "is-wide");
	menu.removeAttribute("popover");
	if (row.scrollWidth > row.clientWidth) {
		header.classList.remove("is-wide");
		menu.setAttribute("popover", "auto");
		if (wasOpen) menu.showPopover();
	}
	requestAnimationFrame(() => header.classList.remove("is-measuring"));
}

fitMenu();
const watcher = new ResizeObserver(fitMenu);
watcher.observe(header);
watcher.observe(menu);
