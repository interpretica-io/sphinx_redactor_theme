"""Interpretica theme for Sphinx.

Install the package and set ``html_theme = 'interpretica_theme'``, or put
this folder on ``html_theme_path``. Both routes give the same theme.
"""

from os import path

__version__ = '1.0.0'


def get_html_theme_path():
    """Return the folder that holds this theme, for ``html_theme_path``."""
    return path.dirname(path.dirname(path.abspath(__file__)))


def setup(app):
    app.add_html_theme('interpretica_theme', path.dirname(path.abspath(__file__)))
    return {
        'version': __version__,
        'parallel_read_safe': True,
        'parallel_write_safe': True,
    }
