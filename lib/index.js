"use strict"

const pkg = require("../package.json")

const LINK = /\[[^\]]*\]\(([^)]*)\)/

/**
 * madeInAustria
 * A list of neat projects made in Austria.
 *
 * Usage:
 *
 * ```js
 * const madeInAustria = require("made-in-austria")
 * // => [{ language: "JavaScript", stars: 10524, author: "enyo", name: "dropzone", ... }, ...]
 * ```
 *
 * @name madeInAustria
 * @type {Array} An array of objects containing:
 *
 *  - `language` (String): The main language of the project.
 *  - `stars` (Number): The number of stars (at the time the list was generated).
 *  - `author` (String): The GitHub username of the author.
 *  - `name` (String): The repository name.
 *  - `url` (String): The repository url.
 *  - `description` (String): The project description.
 *  - `website` (String): The project website (empty string if not available).
 */
const madeInAustria = []

const installation = pkg.blah.installation
installation.forEach((section, i) => {
    if (!section.table) { return }
    const heading = installation[i - 1] && installation[i - 1].h3 || ""
    const language = heading.replace(/\s*#$/, "")
    section.table.rows.forEach(([stars, nameCell, description, websiteCell]) => {
        const [authorPart, repoPart] = nameCell.split(")/[")
        const url = (repoPart.match(/\]\(([^)]*)\)/) || [])[1] || ""
        madeInAustria.push({
            language,
            stars: Number(stars),
            author: (authorPart.match(/\[@([^\]]*)\]/) || [])[1] || "",
            name: url.split("/").filter(Boolean).pop() || "",
            url,
            description,
            website: (websiteCell.match(LINK) || [])[1] || ""
        })
    })
})

module.exports = madeInAustria
