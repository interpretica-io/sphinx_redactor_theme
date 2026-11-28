"""Sphinx configuration for the Interpretica theme's own documentation.

The theme is found the same three ways the manuals find it:

* default: from this checkout (the folder above ``docs/``);
* ``THEME_PATH=<dir>``: from a folder holding ``interpretica_theme/``,
  as the documentation build scripts set it up;
* ``THEME_PATH=`` (empty): from the installed package's entry point.
"""

import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(HERE)

sys.path.insert(0, HERE)  # the autodoc example package

with open(os.path.join(ROOT, 'interpretica_theme', '__init__.py')) as f:
    release = re.search(r"__version__ = '([^']+)'", f.read()).group(1)
version = release

project = 'Interpretica Theme'
copyright = 'Interpretica'

extensions = [
    'sphinx.ext.autodoc',
    'sphinx.ext.mathjax',
    'sphinx.ext.viewcode',
]

master_doc = 'index'
exclude_patterns = ['_build']
pygments_style = None  # let the theme pick light and dark styles

html_theme = 'interpretica_theme'
theme_path = os.environ.get('THEME_PATH', ROOT)
if theme_path:
    html_theme_path = [theme_path]
html_logo = '_static/interpretica-logo.png'
html_static_path = ['_static']
html_theme_options = {
    'cta_url': 'https://github.com/interpretica-io/sphinx_redactor_theme',
    'cta_label': 'GitHub',
}
html_context = {
    'display_github': True,
    'github_user': 'interpretica-io',
    'github_repo': 'sphinx_redactor_theme',
    'github_version': 'master',
    'conf_py_path': '/docs/',
}
