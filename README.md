# MambaScript 2.0 for Visual Studio Code

Write MambaScript in `.mamba` and `.kofu` files. This extension highlights types, control flow, the `_` standard library, blueprints, imports and interpolated strings. It includes **60 snippets**. **22 are complete programs** with expected output, so you can check a change without setting up a project.

## Understand the compiler without leaving your editor

Open the Command Palette in a MambaScript file. Use **MambaScript: Check Current File** to see syntax and type errors in Problems. Select a row to jump to the code. Try assigning `'three'` to `count :: Number`, read the suggested fix, then change the value to `3` and check again.

Use **MambaScript: Preview Generated JavaScript** to compare the current file with the JavaScript beside it. Both commands use the included 2.0.3 compiler, including unsaved edits. They check one file at a time and never execute your application. Run your project tests to verify imports and behavior.

## Try a filtered loop

1. Open an empty `menu.mamba` file. Confirm **MambaScript** appears in the status bar. If it does not, choose **Change Language Mode** from the command palette.
2. Type `forwhen` and select **Filtered loop with a named function** from the suggestions. You can also use **Insert Snippet**. Press Tab to visit each editable field. Keep the defaults for now.
3. Read the last line out loud. Which drinks will reach `printFood`?

```mamba
foods :: String[] = ['tea', 'coffee', 'juice']
printFood = (food :: String) -> present food
printFood food forEvery food in foods when food isnt 'coffee'
```

Save the file. In a terminal in the same folder with Node.js and npm installed, install the compiler locally and run the file.

```sh
npm install --save-dev mambascript@2.0.3
npx mamba --strict menu.mamba
```

Expect `tea` and `juice` on separate lines. The `when` clause decides which values reach the function. Change **only** the word after `isnt` to `'tea'` and run again. Now you should see `coffee` and `juice`.

## Pick a program to explore

Start each example in a fresh file. The suggestion describes its output. Your changes to a linked name appear in its other uses as you type.

| What you want to try | Prefix | Change to make |
|---|---|---|
| Value, function or list with a type | `typed`, `typedfn`, `typedlist` | Replace an integer with text. Use `--strict` to locate the mismatch. |
| Filtered loop | `forwhen` | Skip a different item. |
| Negative guard, conditional value or case | `unless`, `choose`, `match` | Reverse the condition or try a status outside the known cases. |
| Handle an error and finish cleanup | `recover` | Change the count to 2. Which line still prints? |
| Transform, select or total values | `msmap`, `msfilter`, `msreduce` | Empty the list. What happens to the starting value? |
| Find one item or test the collection | `msfind`, `mssome`, `msevery` | Arrange for exactly one match. |
| Group, count or sort by a rule | `msgroup`, `mscount`, `mssort` | Add a guest named Ada or another tea order. |
| Copy or unpack a record | `msclone`, `unpack` | Change one field and compare both records. |
| Build an instance | `instance` | Create a second ticket with another number. |
| Embed a name in text or supply a default | `greet`, `fallback` | Try a new name or replace `missing` with zero. |

## Insert part of a larger program

The remaining snippets assume some surrounding code. Replace sample identifiers with names in your file. Testing helpers expect a runner that supplies their functions.

| Prefix | Inserts |
|---|---|
| `blu`, `cla`, `make` | A blueprint with an optional parent, or an instance |
| `fun`, `bfun` | Function or arrow with a lexical receiver |
| `fora`, `foro`, `forr`, `forrex` | Array, object and range loops |
| `if`, `ife`, `ifte`, `elif`, `unl`, `consider`, `swi` | A branch, value, guard or case |
| `att`, `try`, `panic` | Error handling and reporting |
| `grab`, `req`, `share` | An import or export |
| `wait`, `waitall` | One asynchronous result or several |
| `log`, `warn`, `error` | `present` or `complain` |
| `ra`, `pt`, `:`, `#`, `/3` | A range, point, field, interpolation or section heading |
| `de`, `i`, `be`, `af`, `ex`, `spy` | Test suite, test, setup, teardown, expectation or Jasmine spy |

## When a program looks wrong

- A rejected assignment to `share` or `missing` usually means you picked a keyword for a variable. Try `portion` or `unavailable`. Keep `_` free for standard library helpers.
- Text inside single quotes stays literal. Insert the `#` interpolation snippet **inside double quotes**.
- If a block contains the wrong lines, check its indentation. The extension also recognizes `# region` and `# endregion` folding markers.
- Highlighting is a reading aid. Run `npx mamba --strict -p menu.mamba` to check the saved program and inspect its generated JavaScript without running it.

## Installation and support

Search for `arthurbernierjr.language-mambascript` in VS Code. In compatible editors with a different catalog, choose **Extensions: Install from VSIX…** and select a verified release file. Then open a `.mamba` or `.kofu` file.

- [Start a lesson](https://mambascript.org/learn/)
- [Learn the language, compiler and standard library](https://mambascript.org/docs/reference/mambascript-guide/)
- [Report an extension issue](https://github.com/mambascript/language-mambascript/issues)

MambaScript is maintained by [Code Come Up by Big Poppa Code](https://codecomeup.com/).

## Contributing

Run `npm ci` and `npm test` for the extension configuration, grammar and indentation checks. For `npm run test:compiler`, install MambaScript or set `MAMBA_COMPILER` to its module entry. The test expands the actual snippets, compares strict output on both parsers, compiles the README example and checks each runnable recipe and selected edits. Run `npm run package` to repeat these checks and create a VSIX.
