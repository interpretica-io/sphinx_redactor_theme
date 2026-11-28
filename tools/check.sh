#!/bin/bash
# Build the documentation with the theme in each way the manuals use it.
# Usage: tools/check.sh [OUT_DIR]
#
# 1. From this checkout, with every Sphinx warning treated as an error.
# 2. The way the manuals' build scripts do it: copy the legacy
#    sphinx_redactor_theme link with "cp -R -L" into a theme folder.
# 3. From the wheel, through the sphinx.html_themes entry point.
#
# Each build must load the theme stylesheet and its font.

set -e

TOP_DIR="$(cd "$(dirname "$0")/.." ; pwd -P)"
OUT_DIR="${1:-${TOP_DIR}/_build/check}"
SPHINX="sphinx-build -q -E -W --keep-going -b html"

fail()
{
    echo "FAIL: $*" >&2
    exit 1
}

# The page must link the theme stylesheet, and the font must be there.
check_site()
{
    local site="$1"

    grep -q '_static/css/interpretica.css' "${site}/index.html" ||
        fail "${site}: no theme stylesheet"
    test -f "${site}/_static/fonts/inter-latin-wght-normal.woff2" ||
        fail "${site}: no Inter font"
    test -f "${site}/_static/js/interpretica.js" ||
        fail "${site}: no theme script"
    grep -q 'class="site-sidebar"' "${site}/index.html" ||
        fail "${site}: not the Interpretica layout"
    echo "ok: ${site}"
}

rm -rf "${OUT_DIR}"
mkdir -p "${OUT_DIR}"

echo "== 1. checkout"
${SPHINX} "${TOP_DIR}/docs" "${OUT_DIR}/checkout"
check_site "${OUT_DIR}/checkout"

echo "== 2. legacy copy of sphinx_redactor_theme"
mkdir -p "${OUT_DIR}/theme"
cp -R -L "${TOP_DIR}/sphinx_redactor_theme" "${OUT_DIR}/theme/interpretica_theme"
THEME_PATH="${OUT_DIR}/theme" ${SPHINX} "${TOP_DIR}/docs" "${OUT_DIR}/legacy"
check_site "${OUT_DIR}/legacy"

echo "== 3. wheel"
python3 -m venv "${OUT_DIR}/venv"
"${OUT_DIR}/venv/bin/pip" -q install --upgrade pip build
"${OUT_DIR}/venv/bin/python" -m build -q --wheel --outdir "${OUT_DIR}/dist" "${TOP_DIR}"
"${OUT_DIR}/venv/bin/pip" -q install "${OUT_DIR}"/dist/*.whl "${SPHINX_REQ:-sphinx}"
(cd "${OUT_DIR}" &&
 THEME_PATH= "${OUT_DIR}/venv/bin/sphinx-build" -q -E -W --keep-going -b html \
     "${TOP_DIR}/docs" "${OUT_DIR}/wheel")
check_site "${OUT_DIR}/wheel"

echo "All checks passed."
