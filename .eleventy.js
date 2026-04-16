module.exports = function(eleventyConfig) {

  // Collections (optional for now)
  eleventyConfig.addCollection("people", function(collection) {
    return collection.getFilteredByGlob("src/people/*.md");
  });

  eleventyConfig.addCollection("projects", function(collection) {
    return collection.getFilteredByGlob("src/projects/*.md");
  });

  eleventyConfig.addCollection("publications", function(collection) {
    return collection.getFilteredByGlob("src/publications/*.md");
  });

  return {
    dir: {
      input: "src",
      includes: "_includes",
      layouts: "_includes/layouts",
      output: "_site"
    }
  };
};
