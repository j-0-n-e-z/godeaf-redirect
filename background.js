function getToday() {
  const now = new Date();
  const day = now.getDate();
  const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
  return day + months[now.getMonth()];
}

const dateRegex = /^\d{1,2}(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\./i
const host = "godeaf.one"

chrome.webNavigation.onBeforeNavigate.addListener((details) => {
  const url = new URL(details.url);

  if (!url.hostname.endsWith(host)) return;

  const today = getToday();

  if (url.hostname.startsWith(today + ".")) return;

  let newHost;

  if (dateRegex.test(url.hostname)) {
    newHost = url.hostname.replace(dateRegex, today + ".");
  } else {
    newHost = today + "." + url.hostname;
  }

  const newUrl = url.protocol + "//" + newHost + url.pathname + url.search + url.hash;

  chrome.tabs.update(details.tabId, { url: newUrl });
});