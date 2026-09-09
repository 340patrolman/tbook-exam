#!/bin/sh
# T-Book 기출 — 빌드 도구 없이 이어붙이기만 한다(빌드 도구 도입 금지 규칙).
# 사용: sh build.sh   → index.html 을 다시 만든다.
# 조각 규칙: 각 .js 는 「 {id:"...", ... },」 항목들만 담고, 배열 여닫기(const EXAM_ITEMS = [ / ];)는 이 스크립트가 붙인다.
#           마지막 조각을 뺀 나머지는 끝에 쉼표가 있어야 한다.
set -e
cd "$(dirname "$0")"
{
  cat src/head.html
  printf 'const EXAM_ITEMS = [\n'
  cat data/2026_실무종합_01_20.js
  cat data/2026_실무종합_21_40.js
  cat data/2026_형법_교통4_구형식.js
  cat data/2026_나머지_구형식.js
  printf ',\n'
  cat data/2025_실무종합.js
  printf ',\n'
  cat data/2025_형법.js
  printf ',\n'
  cat data/2025_형사소송법.js
  printf ',\n'
  cat data/2025_헌법.js
  printf '\n];\n'
  cat src/tail.html
} > index.html
echo "index.html $(wc -c < index.html) B · 문항 $(grep -c '^ {id:\"' index.html)"
