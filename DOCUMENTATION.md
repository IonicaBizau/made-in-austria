## Documentation

You can see below the API reference of this module.

### `madeInAustria`
A list of neat projects made in Austria.

Usage:

```js
const madeInAustria = require("made-in-austria")
// => [{ language: "JavaScript", stars: 10524, author: "enyo", name: "dropzone", ... }, ...]
```

#### Type
- **Array** An array of objects containing:

 - `language` (String): The main language of the project.
 - `stars` (Number): The number of stars (at the time the list was generated).
 - `author` (String): The GitHub username of the author.
 - `name` (String): The repository name.
 - `url` (String): The repository url.
 - `description` (String): The project description.
 - `website` (String): The project website (empty string if not available).

