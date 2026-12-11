---
title: Environment
order: 10
---

# {{ $frontmatter.title }}

`listr2` supports only modern `node.js` environments, since it is mostly intended for CLI applications, but can be used as a task list in any application.

<!-- more -->

- `listr2` is bundled only as `esm`, and `cjs` code loads it with `require()`.
- You need an active `node.js` release line meeting the minimum version in `listr2`'s `package.json` `engines` field; end-of-life versions are not supported.

## Supporting Multiple Node Module Structures <Version version="v10.1.0" /><GithubIssue :issue="755" />

`listr2` is bundled only as `esm`, which keeps the package small. Every supported `node.js` version can [load `esm` with `require()`](https://nodejs.org/api/modules.html#loading-ecmascript-modules-using-require), so `cjs` code uses it through `require('listr2')`.

Thanks to [@hyperz111](https://github.com/hyperz111) for suggesting the `esm`-only bundle.
