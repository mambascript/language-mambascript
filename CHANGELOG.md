# Changelog

## 2.0.4

- Use MambaScript 2.0.4 for diagnostics and JavaScript previews. Snippets remain compatible with both parsers.

## 2.0.3

- Bundle the published MambaScript 2.0.3 compiler for diagnostics and JavaScript previews.

## 2.0.2

- Check the active buffer and preview JavaScript with the bundled compiler.

- Add 22 runnable examples with editable fields and expected output. Keep all 38 previous prefixes and add explanations for each.
- Recognize type separators, typed parameters, standard library functions and invalid assignments to `share` and `missing`.
- Indent records after an assignment. Keep single-line loops and conditionals at the current level.
- Verify the generated code, console output and practice edits before packaging.

## 2.0.0

- Use native MambaScript 2.0 vocabulary in all recommended snippets.
- Register all 38 snippets in the VS Code snippet format while retaining existing prefixes.
- Correct blueprint inheritance and construction highlighting, protect property names from builtin highlighting, and recognize primitive type names.
- Replace incompatible indentation expressions with JavaScript-compatible rules and MambaScript comment folding markers.
- Package only the declarative language assets and public documentation; remove the unused runtime entry point from the manifest.
- Add real TextMate tokenization and strict dual-parser snippet checks.

## 0.1.0

- Initial language grammar and snippets.
