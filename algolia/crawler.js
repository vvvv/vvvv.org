new Crawler({
  rateLimit: 8,
  maxDepth: 10,
  renderJavaScript: false,
  sitemaps: ["https://vvvv.org/sitemap.xml"],
  ignoreCanonicalTo: false,
  discoveryPatterns: ["https://vvvv.org/blog/**"],
  exclusionPatterns: [
    "https://vvvv.org/blog/**/page/**",
    "https://vvvv.org/blog/page/**",
    "**.xml",
  ],
  schedule: "on the last day of the month",
  cache: { enabled: true },
  actions: [
    {
      indexName: "visualprogramming",
      pathsToMatch: ["https://vvvv.org/blog/**"],
      recordExtractor: ({ $, helpers }) => {
        // Only index single blog posts (skip /blog/ and /blog/<year>/ list pages)
        if (!$(".post .header").length) {
          return [];
        }

        // Read category before removing the sticky top bar
        const category = $(".prev-next a:nth-child(3)").first().text().trim();

        // Remove parts we don't want to crawl
        $("#vvvv-navbar").remove();
        $(".sticky-top").remove();
        $(".sidebar").remove();
        $(".comments").remove();
        $("#videoBlocker").remove();
        $("#contact").remove();
        $(".list").remove();
        $("#footer").remove();

        return helpers.docsearch({
          recordProps: {
            lvl0: {
              selectors: "",
              defaultValue: category || "Blog",
            },
            lvl1: ".post .header h2",
            lvl2: ".post .content h2",
            lvl3: ".post .content h3",
            lvl4: ".post .content h4",
            lvl5: "",
            lvl6: "",
            content:
              ".post .content p, .post .content li, .post .content td, .post .content figcaption, .post .content .alert",
          },
          aggregateContent: true,
          recordVersion: "v3",
        });
      },
    },
  ],
  initialIndexSettings: {
    visualprogramming: {
      attributesForFaceting: ["type", "lang"],
      attributesToRetrieve: [
        "hierarchy",
        "content",
        "anchor",
        "url",
        "url_without_anchor",
        "type",
      ],
      attributesToHighlight: ["hierarchy", "content"],
      attributesToSnippet: ["content:10"],
      camelCaseAttributes: ["hierarchy", "content"],
      searchableAttributes: [
        "unordered(hierarchy.lvl0)",
        "unordered(hierarchy.lvl1)",
        "unordered(hierarchy.lvl2)",
        "unordered(hierarchy.lvl3)",
        "unordered(hierarchy.lvl4)",
        "unordered(hierarchy.lvl5)",
        "unordered(hierarchy.lvl6)",
        "content",
      ],
      distinct: true,
      attributeForDistinct: "url_without_anchor",
      customRanking: [
        "desc(weight.pageRank)",
        "desc(weight.level)",
        "asc(weight.position)",
      ],
      ranking: [
        "words",
        "filters",
        "typo",
        "attribute",
        "proximity",
        "exact",
        "custom",
      ],
      highlightPreTag: '<span class="algolia-docsearch-suggestion--highlight">',
      highlightPostTag: "</span>",
      minWordSizefor1Typo: 3,
      minWordSizefor2Typos: 7,
      allowTyposOnNumericTokens: false,
      minProximity: 1,
      ignorePlurals: true,
      advancedSyntax: true,
      attributeCriteriaComputedByMinProximity: true,
      removeWordsIfNoResults: "allOptional",
    },
  },
  appId: "",
  apiKey: "",
  startUrls: ["https://vvvv.org/blog/"],
  indexPrefix: "",
});