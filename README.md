# Неправильні дієслова

Тренажер англійських неправильних дієслів: 235 дієслів з перекладом, транскрипцією, прикладами, озвученням і перевіркою вимови.

Сайт: https://vexbor.github.io/irregular-verbs/

## Перевірка вимови

- **На сайті:** розпізнавання, вбудоване в браузер (Chrome, Safari). Chrome зазвичай надсилає запис на сервери Google.
- **На своєму комп'ютері:** Whisper, без інтернету й точніше для коротких слів.

## Спільний прогрес

Вхід через Google (Firebase Authentication), історія слів зберігається у Firestore. Для власної копії створи свій проєкт Firebase, заміни `docs/firebase-config.js` і опублікуй правила з `firestore.rules`. Значення `null` вимикає вхід.

## Запуск на комп'ютері

Потрібні Node.js і [uv](https://docs.astral.sh/uv/).

```bash
uv venv voice/venv
uv pip install --python voice/venv/bin/python -r voice/requirements.txt
voice/venv/bin/python -c "from faster_whisper import download_model; download_model('base.en', output_dir='voice/models/whisper-base.en')"
node server.js
```

Далі відкрий http://localhost:8000.

Щоб перезаписати аудіо після зміни `docs/verbs.js`, потрібен ще ffmpeg:

```bash
voice/venv/bin/python -m piper.download_voices --data-dir voice/models en_GB-cori-medium
node voice/make_audio.js
```

## Голос

Аудіо синтезовано програмою [Piper](https://github.com/OHF-Voice/piper1-gpl) голосом [cori](https://huggingface.co/rhasspy/piper-voices/tree/main/en/en_GB/cori/medium). Він навчений на [Hi-Fi Multi-Speaker English TTS Dataset](https://www.openslr.org/109/) (NVIDIA Corporation, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)), записи читала Cori Samuel для LibriVox.
