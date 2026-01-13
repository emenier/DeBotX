const FILTER_CHAR = "—";
const HIDE_STYLE_ID = "em-dash-hide-style";

function setFilterState(isEnabled) {
  const existingStyle = document.getElementById(HIDE_STYLE_ID);

  if (isEnabled) {
    // If enabled, add the style tag if it doesn't exist
    if (!existingStyle) {
      const style = document.createElement("style");
      style.id = HIDE_STYLE_ID;

      style.textContent = `.has-em-dash { display: none !important; }`;
      document.head.appendChild(style);
    }
  } else {

    if (existingStyle) {
      existingStyle.remove();
    }
  }
}


function scanTweets() {
  const tweets = document.querySelectorAll('article[data-testid="tweet"]');

  tweets.forEach((tweet) => {
    // Skip if already marked
    if (tweet.classList.contains("checked-for-emdash")) return;

    const tweetTextElement = tweet.querySelector('div[data-testid="tweetText"]');
    if (tweetTextElement) {
      if (tweetTextElement.innerText.includes(FILTER_CHAR)) {

        tweet.classList.add("has-em-dash");
      }
    }
    tweet.classList.add("checked-for-emdash");
  });
}


browser.storage.local.get("filterEnabled").then((result) => {
  // Default to true if not set
  const isEnabled = result.filterEnabled !== false;
  setFilterState(isEnabled);
});


browser.storage.onChanged.addListener((changes) => {
  if (changes.filterEnabled) {
    setFilterState(changes.filterEnabled.newValue);
  }
});


scanTweets();
const observer = new MutationObserver(() => scanTweets());
observer.observe(document.body, { childList: true, subtree: true });
