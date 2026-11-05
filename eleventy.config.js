import path from "node:path"
import browserslist from "browserslist"
import { browserslistToTargets, bundle } from "lightningcss"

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

export default function(eleventyConfig) {
    eleventyConfig.addPassthroughCopy("fonts")
    eleventyConfig.addTemplateFormats("css")
    eleventyConfig.addExtension("css", { outputFileExtension: "css", compile: compileCss })
    eleventyConfig.addShortcode("currentYear", () => Temporal.Now.plainDateISO().year)
}
