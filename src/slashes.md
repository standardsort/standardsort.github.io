---
layout: slash
title: Slashes
summary: The list of all my IndieWeb [slash pages](https://slashpages.net/).
---
{%- assign items = collections.slash | sort: "url" %}
|Slash Page|Description|
|:---------|:----------|
{%- for item in items %}
|[{{ item.url | remove_last: "/"}}]({{ item.url }})|{{ item.data.summary }}|
{%- endfor %}
