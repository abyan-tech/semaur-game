# Audio assets

This project uses procedural Web Audio synthesis for its current epic
adventure background atmosphere and interface effects. This avoids shipping
large or unlicensed audio files and avoids broken references to assets that
are not present.

**Missing asset:** no properly licensed epic instrumental recording is included
in this project. The expected replacement path is:

`public/sounds/background/adventure-theme.mp3`

Do not add or reference this MP3 until a royalty-free or properly licensed
instrumental soundtrack has been obtained.

The requested MP3 asset layout is reserved below for optional replacement:

- `background/adventure-theme.mp3`
- `effects/letter-click.mp3`
- `effects/letter-remove.mp3`
- `effects/button-click.mp3`
- `effects/hint.mp3`
- `effects/correct-answer.mp3`
- `effects/wrong-answer.mp3`
- `effects/next-question.mp3`
- `effects/victory.mp3`

If externally licensed recordings are added later, use royalty-free or
public-domain sources and update the synth/effect manager to load those files.
