# https://standardsort.com

This project contains all the source and written work for my website.

## Setting Up

For tooling used to prepare assets for the website:

```
brew install node@26 python fonttools brotli
```

Install all dependencies:

```
npm install
```

Optionally, if there are puppeteer problems with glyphhanger:

```
npx puppeteer browsers clear
npx puppeteer browsers install chrome
```

## Operations

### `npm run serve`
Run a local server to work on the site.

### `npm run build`
Build a deployable version of the site.

## Licensing

This project is licensed under the [Creative Commons Attribution-NoDerivatives 4.0 International License](./LICENSES/CC-BY-ND-4.0.md)
with source code used to display content licensed under the [MIT License](./LICENSES/MIT.md).
