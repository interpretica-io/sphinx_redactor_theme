=====
Usage
=====

Install
=======

From a checkout
---------------

The manuals clone this repository and put the theme folder on
``html_theme_path``:

.. code-block:: python

   html_theme = 'interpretica_theme'
   html_theme_path = ['/path/to/checkout']

The path is the folder that *holds* ``interpretica_theme/``, not the theme
folder itself.

As a package
------------

.. code-block:: console

   $ pip install git+https://github.com/interpretica-io/sphinx_redactor_theme

The package registers the theme through an entry point, so
``html_theme = 'interpretica_theme'`` is enough.

Requirements
------------

Sphinx 7.2 or newer. Continuous integration builds this site with
Sphinx 7.2.6, the version in Ubuntu 24.04, and with the latest release.

The old name
------------

The repository root keeps ``sphinx_redactor_theme`` as a link to
``interpretica_theme``. Build scripts that copy
``sphinx_redactor_theme`` (with ``cp -R -L``) still get the current
theme. New scripts should copy ``interpretica_theme``.

Options
=======

Set these in ``html_theme_options``.

.. list-table::
   :header-rows: 1
   :widths: 22 18 60

   * - Option
     - Default
     - Effect
   * - ``logo_only``
     - ``True``
     - Show only the logo, without the project name next to it. When
       there is no ``html_logo``, the name is always shown.
   * - ``display_version``
     - ``True``
     - Show ``version`` in the pill next to the logo.
   * - ``navigation_depth``
     - ``4``
     - Depth of the sidebar tree.
   * - ``collapse_navigation``
     - ``True``
     - Expand only the branch of the current page.
   * - ``homepage_url``
     - ``https://interpretica.io``
     - Link at the right of the header. Empty hides it.
   * - ``homepage_label``
     - ``interpretica.io``
     - Text of that link.
   * - ``cta_url``
     - empty
     - Blue button at the right of the header. Empty hides it.
   * - ``cta_label``
     - ``Try now``
     - Text of that button.

Source links
============

At the bottom of each page the theme links to the page source. Set these
in ``html_context``:

.. list-table::
   :header-rows: 1
   :widths: 40 60

   * - Keys
     - Link
   * - ``display_github``, ``github_user``, ``github_repo``,
       ``github_version``, ``conf_py_path``
     - *Edit on GitHub*. ``github_host`` changes the host.
   * - ``display_bitbucket``, ``bitbucket_user``, ``bitbucket_repo``,
       ``bitbucket_version``, ``conf_py_path``
     - *Edit on Bitbucket*.
   * - ``source_url_prefix``
     - *View page source*, at that prefix.

Without them, *View page source* points at the copy Sphinx puts in
``_sources/`` when ``html_show_sourcelink`` is on.

The footer shows ``build_id`` with ``build_url``, or ``commit``, or
``last_updated``, the first that is set.

Logo in dark mode
=================

In dark mode the theme turns the logo white with a CSS filter. A logo
with colours of its own can be swapped for a white variant in a custom
stylesheet instead:

.. code-block:: css

   @media (prefers-color-scheme: dark) {
       img.logo {
           content: url("logo-white.png");
           filter: none;
       }
   }

Behaviour
=========

* :kbd:`/` focuses the search field; :kbd:`Esc` closes the menu on small
  screens.
* Code blocks get a copy button. It leaves out prompts and output.
* *On this page* follows the section in view.
* Wide tables scroll inside their card.
