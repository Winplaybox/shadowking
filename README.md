# shadowking

Get perfect shadows every time for the non-designer.

# Installation

`npm i shadowking --save`

Then...

```
import { shadowking } from 'shadowking';

shadowking({
    shadow_type:'soft',
    padding:false,
    margin:false
});
```

## Options

Shadowking supports 3 options, both of which are optional:

* *shadow_type* - _hard | soft_ (Defaults to soft)
* *padding* - _boolean_ (Defaults to false)
* *margin* - _boolean_ (Defaults to false)
Add the `shadowking` class to any element (e.g. `<img class="shadowking" src="...">`) before calling `shadowking()`. TypeScript types are included.

## Changelog

### 1.1.0
- `shadowking()` no longer throws when called without options and no longer mutates the options object.
- No-op outside the browser (safe for SSR).
- TypeScript types, tests, CI, weekly Dependabot, npm publish workflow.
