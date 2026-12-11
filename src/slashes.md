---
layout: slash
title: Slashes
summary: This is a list of all my IndieWeb [slash pages](https://slashpages.net/).
---

{%- for item in collections.slash %}
- [{{ item.url | remove_last: "/" }}]({{ item.url }}): {% if page.url == item.url %}You're on it.{% else %}{{ item.data.summary }}{% endif %}
{%- endfor %}
