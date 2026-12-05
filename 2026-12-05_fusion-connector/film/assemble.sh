#!/bin/sh
cd "$(dirname "$0")" && cat src/a_head.js src/b_world.js src/e8_cfg.js src/e9_chrome.js src/f_render.js > film.js && cp ../script/script.json script.json && echo "film.js $(wc -c < film.js) bytes"
