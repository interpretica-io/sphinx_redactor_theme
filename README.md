<p align="center">
  <img src=".github/assets/banner.jpg" alt="interpretica_theme" width="100%">
</p>

<p align="center">
  <a href="https://github.com/interpretica-io/sphinx_redactor_theme/actions/workflows/ci.yml"><img src="https://github.com/interpretica-io/sphinx_redactor_theme/actions/workflows/ci.yml/badge.svg?branch=master" alt="CI"></a>
  <img src="https://img.shields.io/badge/sphinx-7.2%2B-informational" alt="Sphinx 7.2+">
  <a href="LICENSE"><img src="https://img.shields.io/github/license/interpretica-io/sphinx_redactor_theme" alt="License"></a>
</p>

# Interpretica Theme

The Sphinx theme of the Interpretica manuals. It follows the Midair app:
Inter, a navy field, a floating sidebar, frosted cards and pill controls.
Light and dark follow the reader's system setting.

Needs Sphinx 7.2 or newer.

## Use it

From a checkout, which is how the manuals build:

```python
# conf.py
html_theme = 'interpretica_theme'
html_theme_path = ['/path/to/this/checkout']
```

The path is the folder that holds `interpretica_theme/`.

As a package:

```console
pip install git+https://github.com/interpretica-io/sphinx_redactor_theme
```

The package registers the theme, so `html_theme = 'interpretica_theme'`
is enough.

Options (`html_theme_options`):

| Option                | Default                   | Effect                                    |
| --------------------- | ------------------------- | ----------------------------------------- |
| `logo_only`           | `True`                    | Logo without the project name             |
| `display_version`     | `True`                    | `version` in the pill next to the logo    |
| `navigation_depth`    | `4`                       | Depth of the sidebar tree                 |
| `collapse_navigation` | `True`                    | Expand only the current page's branch     |
| `homepage_url`        | `https://interpretica.io` | Link at the right of the header           |
| `homepage_label`      | `interpretica.io`         | Its text                                  |
| `cta_url`             | empty                     | Blue button in the header; empty hides it |
| `cta_label`           | `Try now`                 | Its text                                  |

Source links, the footer and the dark-mode logo are described in
[docs/usage.rst](docs/usage.rst).

## The old name

The theme started as a fork of `sphinx_redactor_theme`; nothing of it is
left. The repository root keeps `sphinx_redactor_theme` as a link to
`interpretica_theme`, so build scripts that run

```sh
cp -R -L sphinx_redactor_theme "$THEME_PATH/interpretica_theme"
```

keep working. New scripts should copy `interpretica_theme`.

## Layout

```
interpretica_theme/   the theme and its Python package
  theme.conf          options and their defaults
  layout.html         page shell; header, sidebar, footer … are partials
  static/css/         interpretica.css, the only stylesheet
  static/js/          interpretica.js: menu, "/" search, copy, scroll-spy
  static/fonts/       Inter (SIL Open Font License)
docs/                 this theme's site, and a kitchen sink of every element
tools/check.sh        the checks CI runs
```

There is no build step: edit `interpretica.css` and rebuild a site.

## Check a change

```sh
sphinx-build -b html docs _build/html   # look at it, light and dark
tools/check.sh                          # what CI runs
```

`tools/check.sh` builds `docs/` with warnings as errors three ways: from
the checkout, from a `cp -R -L` copy of the old name, and from the wheel.
CI runs it with Sphinx 7.2.6 (Ubuntu 24.04) and with the latest release.

## License

MIT, see [LICENSE](LICENSE). Inter is under the SIL Open Font License,
see [interpretica_theme/static/fonts/Inter-LICENSE.txt](interpretica_theme/static/fonts/Inter-LICENSE.txt).
