// Keep the theme control available without the single-page site's navigation bar.
const themeToggle = document.getElementById("light-toggle");
if (themeToggle) document.querySelector(".post-header").append(themeToggle);

const publications = document.getElementById("publications");
const viewButton = document.getElementById("publication-view");
const heading = document.getElementById("selected-publications");
const groupedTitle = heading.textContent;
const groups = Array.from(publications.querySelectorAll(":scope > ol"), (list) => ({
  list,
  items: Array.from(list.children),
}));
let start = 1;
for (const { list, items } of groups) {
  list.start = start;
  start += items.length;
}

// Use conference dates for accepted papers and posting dates for preprints.
const chronological = groups
  .flatMap((group) => group.items)
  .sort((a, b) => (b.dataset.published || "").localeCompare(a.dataset.published || ""));

function showPublications(all) {
  for (const { list, items } of groups) {
    if (list !== groups[0].list) {
      list.previousElementSibling.hidden = all;
      list.hidden = all;
    }
    if (!all) list.replaceChildren(...items);
  }
  if (all) groups[0].list.replaceChildren(...chronological);
  heading.textContent = all ? "All Publications" : groupedTitle;
  viewButton.textContent = all ? "Group by section" : "All publications";
}

let showingAll = false;
viewButton.hidden = false;
viewButton.addEventListener("click", () => {
  showingAll = !showingAll;
  showPublications(showingAll);
});
