export default function(eleventyConfig) {
    eleventyConfig.addShortcode("currentYear", () => Temporal.Now.plainDateISO().year)
}
