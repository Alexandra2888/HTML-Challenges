05 — Indexable Single-Page App Shell (SEO-first SPA)
#seo #performance ~1 day

Concepts: Meta tags, SEO, performance · Critical rendering path · Essential tags · Forms (search)

Brief: A 4-route mini-site (Home, Blog, Article, Contact) rendered as static HTML files with proper SEO metadata per page. Each page has correct <title>, meta description, canonical URL, Open Graph, JSON-LD. Includes robots.txt, sitemap.xml, and a working RSS feed.

Constraints: No SSR framework. Plain static HTML. Use prefetch/preconnect/dns-prefetch hints strategically. Preload critical fonts.

Deliverables: 4 HTML files, robots.txt, sitemap.xml, rss.xml, notes.md on which resource hints you used where and why.

Stretch: Service worker for offline support of already-visited articles.

Interview gold: "How would you make a React SPA indexable?" — having done the static version, you actually know what indexability requires.
