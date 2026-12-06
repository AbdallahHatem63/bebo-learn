# HTML lesson dialect overlays

`html-course.js` is the Egyptian-Arabic teaching source. Code examples, reference solution code, lesson order, progress keys, correct-answer indices and the pass rate are shared and never loaded from a dialect file.

`course-locales/lessons-ar-eg.json` is generated text export of that source, not a second place to edit it. Each target overlay has the same text paths and a source fingerprint. The runtime accepts only reviewed overlays matching the current fingerprint.

Country choice reads the existing `nx_country` cache, which the account country layer refreshes from its API. For Oman it prefers `ar-om`, then the existing country group's dialect if available, then Egyptian source. Saudi Arabia prefers `ar-sa` then `ar-gulf`. Every ISO country can have its own `ar-xx` overlay without changing the loader. A missing country or an unavailable, stale, malformed or unreviewed file falls back to Egyptian. A clear notice tells non-Egyptian learners when Egyptian text is still being used.

Dialect packs `ar-gulf`, `ar-sham` and `ar-maghreb` are shipped. They are machine-converted from `ar-eg` (about 30% of strings changed: vocabulary, negation, tense prefixes) and have not had a native-speaker review. Interface locale files are separate.

## One batch for the entire course

Run from the repository:

```
python scripts/course-dialects.py sync
python scripts/course-dialects.py export --locale ar-om --file /tmp/oman-batch.json
```

The export contains every lesson's title, goal, visible result, explanatory sections, exercise instructions/hints/acceptance criteria, checks, and all lesson/final question text, choices and explanations. Translate every value in one batch with your translation workflow, preserving keys, numbers, identifiers, URLs and choice order. Reference solution source is shared with the examples and is not rewritten.

The script deliberately does not pretend to translate by swapping a few words, and has no embedded service key. A translation model or translator must do the language work on the whole exported file. Review the batch for dialect quality and technical equivalence, then:

```
python scripts/course-dialects.py install --file /tmp/oman-batch-reviewed.json --reviewed
```

Install checks the complete key set and current source fingerprint, marks the pack reviewed, and adds it to the manifest. Publish the new JSON and manifest together. The loader picks it for the learner's country on the next HTML navigation. If Egyptian source changes later, sync disables stale overlays until they are regenerated and reviewed.

To add other languages such as English, the loader also needs a content direction update. This version intentionally keeps Arabic lesson text RTL and falls back to Egyptian for unshipped languages.
