# react-github-buttons-hzeghari

React components that render GitHub-style Star, Fork, Watch, Used by, and Sponsor buttons for a repository.

[![NPM](https://img.shields.io/npm/v/react-github-buttons-hzeghari.svg)](https://www.npmjs.com/package/react-github-buttons-hzeghari)
[![License](https://img.shields.io/npm/l/react-github-buttons-hzeghari.svg)](https://github.com/hzeghari/react-github-buttons-hzeghari/blob/master/LICENSE)

## Install

```bash
yarn add react-github-buttons-hzeghari
```

```bash
npm install react-github-buttons-hzeghari
```

Peer dependencies:

- `react` `^15 || ^16`
- `react-dom` `^15 || ^16`
- `prop-types` `^15.7.2`

## Usage

```tsx
import React from 'react';
import { Fork, Sponsor, Star, UsedBy, Watch } from 'react-github-buttons-hzeghari';

export default function App() {
  return (
    <div>
      <Star owner="hzeghari" repo="react-github-buttons-hzeghari" />
      <Fork owner="hzeghari" repo="react-github-buttons-hzeghari" />
      <Watch owner="hzeghari" repo="react-github-buttons-hzeghari" />
      <UsedBy owner="hzeghari" repo="react-github-buttons-hzeghari" count={12} />
      <Sponsor owner="hzeghari" repo="react-github-buttons-hzeghari" />
    </div>
  );
}
```

`owner` and `repo` are required strings. Each button opens `https://github.com/{owner}/{repo}` in a new tab.

## Components

| Component | Extra props | Button label | Count |
| --- | --- | --- | --- |
| `Star` | — | Star | `stargazers_count`, linked to `/stargazers` |
| `Fork` | — | Fork | `forks_count`, linked to `/network/members` |
| `Watch` | — | Issues | `watchers_count`, linked to `/issues` |
| `UsedBy` | `count` (number, required) | Used by | the `count` you pass, linked to `/network/dependents` |
| `Sponsor` | — | Sponsor | hidden |

`Star`, `Fork`, and `Watch` call `https://api.github.com/repos/{owner}/{repo}` once on mount. The request is unauthenticated, so it is subject to GitHub's rate limit. The count stays `0` until the response arrives, and it stays `0` if the request fails.

`UsedBy` does not call the API. Pass the dependent count yourself.

`Sponsor` renders the button only.

## Development

```bash
yarn
yarn test
yarn lint
yarn build
```

The example app lives in `example/`:

```bash
cd example
yarn
yarn start
```

`yarn build` inside `example/` writes the production bundle to `example/build`.

## Issues

Report bugs and feature requests at [github.com/hzeghari/react-github-buttons-hzeghari/issues](https://github.com/hzeghari/react-github-buttons-hzeghari/issues).

## License

MIT © [Hamza Zeghari](https://github.com/hzeghari)
