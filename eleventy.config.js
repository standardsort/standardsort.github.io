import path from "node:path"
import siteData from "./src/_data/site.json" with { type: "json" }
import { feedPlugin } from "@11ty/eleventy-plugin-rss"
import syntaxHighlight from "@11ty/eleventy-plugin-syntaxhighlight"
import browserslist from "browserslist"
import { browserslistToTargets, bundle } from "lightningcss"
import markdownIt from "markdown-it"
import markdownItFootnote from "markdown-it-footnote"

const browsersTargets = browserslistToTargets(
    browserslist("baseline 2020, >= 0.01%, not dead")
)

function compileCss(_fileContent, filePath) {
    const parsedFile = path.parse(filePath)
    if (parsedFile.name.startsWith("_")) return

    return async () => {
        const { code } = await bundle({
            filename: filePath,
            minify: true,
            sourceMap: false,
            targets: browsersTargets,
            drafts: {
                customMedia: true
            }
        })
        return code
    }
}

function markdownLibrary() {
    const options = {
        html: true,
        linkify: true,
        typographer: true,
    }
    const md = markdownIt(options).use(markdownItFootnote)

    md.renderer.rules.footnote_block_open = () => (
        '<section class="footnotes">\n' +
        '<h4>Footnotes</h4>\n' +
        '<ol class="footnotes-list">\n'
    )

    const originalFootnoteCaption = md.renderer.rules.footnote_caption
    md.renderer.rules.footnote_caption = (...args) => (
        originalFootnoteCaption(...args).slice(1, -1)
    )

    return md
}

export default function(eleventyConfig) {
    eleventyConfig.addPlugin(syntaxHighlight);
    eleventyConfig.addPlugin(feedPlugin, {
        type: "atom",
        outputPath: "/feed.xml",
        collection: {
            name: "posts",
            limit: 0,
            sort: "descending",
        },
        metadata: {
            language: "en",
            title: siteData.title,
            subtitle: siteData.description,
            base: siteData.baseUrl,
            author: siteData.author,
        },
    })

    eleventyConfig.setLibrary("md", markdownLibrary())

    eleventyConfig.setInputDirectory("src")
    if (process.env.ELEVENTY_RUN_MODE == "build") {
        eleventyConfig.setOutputDirectory("_dist")
    }
    
    eleventyConfig.addPassthroughCopy("src/fonts")
    eleventyConfig.addTemplateFormats("css")
    
    eleventyConfig.addExtension("css", { outputFileExtension: "css", compile: compileCss })

    eleventyConfig.addShortcode("currentTime", () => Date.now())
    eleventyConfig.addShortcode("currentYear", () => Temporal.Now.plainDateISO().year)
    eleventyConfig.addShortcode("yearsWorking", () => {
        const start = Temporal.PlainDate.from("2012-09-01")
        return Temporal.Now.plainDateISO().since(start, { largestUnit: "years" }).years
    })

    eleventyConfig.addFilter("formatDate", date => date.toTemporalInstant().toZonedDateTimeISO("-0700").toPlainDate())
    eleventyConfig.addFilter("debugKeys", Object.keys)

    eleventyConfig.addPreprocessor("drafts", "*", (data, content) => {
        if (data.draft && process.env.ELEVENTY_RUN_MODE == "build") {
            return false
        }
    })
    eleventyConfig.addPreprocessor("dist", "*", (data, content) => {
        if (data.page.inputPath.includes("/_dist/")) {
            return false
        }
    })
}
