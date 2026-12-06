# MambaScript 2.0 for Visual Studio Code

Syntax highlighting and native MambaScript snippets for `.mamba` and `.kofu` files.

## Features

- Highlights MambaScript 2.0 control flow, imports, types, blueprints, strings, interpolation, and comments.
- Includes 38 snippets for functions, imports, loops, error handling, and tests.
- Supports indentation, bracket matching, comment toggling, and `# region` / `# endregion` folding markers.
- Works as a declarative extension; no runtime activation or compiler process is required for editing.

This extension provides editing support. Compile, run, and type-check programs with the separate MambaScript compiler. It does not provide a language server, completion based on inferred types, or inline compiler diagnostics.

## Write MambaScript

```mamba
name :: String = 'Mamba'
greet = (person :: String) -> "Hello, #{person}!"
present greet name

scores :: Int[] = [4, 7, 9]
passing = _.filter scores, (score) -> score >= 7
present passing
```

Use `blueprint`, `inheritsFrom`, and `make` for objects; `forEvery` for loops; `attempt` / `onFail` / `regardless` for errors; and `grab` / `share` for modules. The grammar also highlights supported compatibility spellings when reading older code.

## Snippets

Type a prefix and choose its completion. Existing prefixes remain available:

| Prefix | Inserts |
|---|---|
| `blu`, `cla` | `blueprint` with an optional parent |
| `fun`, `bfun` | Function or lexical-`@` function |
| `fora`, `foro`, `forr`, `forrex` | `forEvery` loops |
| `ife`, `ifte`, `elif` | Conditions with `otherwise` |
| `att`, `try` | `attempt` and `onFail` |
| `grab`, `req`, `share` | Native module syntax |
| `wait`, `waitall` | `waitForIt` and `waitForAll` |
| `log`, `warn` | `present` and `complain` |
| `consider`, `swi`, `panic`, `make` | Native control and object syntax |

Fill the tab stops before compiling. The `#` interpolation snippet belongs inside a double-quoted string. The `error` snippet deliberately preserves `console.error` for error-channel output.

## Install a VSIX

In VS Code, run **Extensions: Install from VSIX…** and choose the release package. Open a `.mamba` file and confirm the language mode is **MambaScript**.

## Learn more

- [MambaScript 2.0 documentation](https://mambascript.org/docs/)
- [Learn MambaScript](https://mambascript.org/learn/)
- [Report an extension issue](https://github.com/mambascript/language-mambascript/issues)

## Development

Run `npm ci` and `npm test` to check the manifest, real TextMate tokenization, language configuration, and snippet structure. `npm run test:compiler` additionally compiles every expanded snippet and README example with strict fast/PEG parity; install the MambaScript compiler or set `MAMBA_COMPILER` to its module entry. A sibling compiler checkout is also supported. Run `npm run package` to build the VSIX after configuring the verified Marketplace publisher ID in `package.json`.
