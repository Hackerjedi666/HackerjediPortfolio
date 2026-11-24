"""Refresh the portfolio reading index from the publishers' public directories."""
import json
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse
from urllib.request import Request, urlopen

SOURCES = [
    ("OverWatch Labs", "https://www.overwatchlabs.ai/blog", "/blog-"),
    ("Forensia journal", "https://web3.forensia.ai/blog", "/blog/"),
    ("Forensia guides", "https://web3.forensia.ai/docs", "/docs/"),
]


class Directory(HTMLParser):
    def __init__(self, home, prefix):
        super().__init__()
        self.home, self.prefix = home, prefix
        self.articles = {}
        self.href = self.heading = None
        self.words = []

    def handle_starttag(self, tag, attrs):
        if tag == "a":
            url = urljoin(self.home, dict(attrs).get("href") or "")
            parsed = urlparse(url)
            if parsed.netloc == urlparse(self.home).netloc and parsed.path.startswith(self.prefix):
                self.href = url
        if self.href and tag in ("h2", "h3", "strong"):
            self.heading, self.words = tag, []

    def handle_data(self, data):
        if self.heading:
            self.words.append(data)

    def handle_endtag(self, tag):
        if tag == self.heading:
            title = " ".join("".join(self.words).split())
            if title:
                self.articles[self.href] = title
            self.heading = None
        if tag == "a":
            self.href = self.heading = None


def catalog(read):
    groups = []
    for name, url, prefix in SOURCES:
        directory = Directory(url, prefix)
        directory.feed(read(url))
        if not directory.articles:
            raise ValueError(f"No article titles found at {url}")
        groups.append(dict(name=name, url=url, entries=[
            dict(title=title, url=href) for href, title in directory.articles.items()
        ]))
    target = Path(__file__).resolve().parents[1] / "app/folio/reading-index.json"
    target.write_text(json.dumps(groups, ensure_ascii=False, indent=2) + "\n")


def fetch(url):
    with urlopen(Request(url, headers={"User-Agent": "Portfolio reading index"}), timeout=30) as response:
        return response.read().decode()


if __name__ == "__main__":
    catalog(fetch)
