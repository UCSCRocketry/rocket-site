---
description: Meet the 2026–27 UCSC Rocket Team leads and subleads.
title: Leadership
hide:
  - navigation
  - toc
  - footer
---

{% macro portrait(person) -%}
{% if person.id %}
<img class="roster-{{ person.id }}" src="../assets/team/{{ person.id }}.webp" alt="" {{ portrait_size(person.id) }} loading="lazy" decoding="async">
{% endif %}
{%- endmacro %}

{% macro card(person) -%}
<article class="roster-card">
{{ portrait(person) }}
<div>
<h3>{{ person.name | e }}</h3>
{% if person in leads.competition %}
<a class="roster-role" href="../projects/{{ person.position | lower }}/">{{ person.position }} →</a>
{% elif person in leads.rnd or person in leads.cert %}
<a class="roster-role" href="../projects/#{{ 'research-development' if person in leads.rnd else 'certification' }}">{{ person.position | e }} →</a>
{% else %}
<span class="roster-role">{{ person.position | e }}</span>
{% endif %}
<p>{{ person.short_bio | e }}</p>
{% if person.socials %}
<div class="socials">
{% for network, url in person.socials.items() %}
{% set label = {'github':'GitHub','linkedin':'LinkedIn','website':'Personal website','instagram':'Instagram'}[network] %}
<a href="{{ url | e }}" target="_blank" rel="noopener" aria-label="{{ person.name | e }} · {{ label }}" title="{{ label }}" class="{{ 'personal-website' if network == 'website' else '' }}">
{% if network == 'linkedin' %}<svg aria-hidden="true" focusable="false" data-prefix="fab" data-icon="linkedin" class="svg-inline--fa fa-linkedin fa-w-14" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" style="width:100%; height:100%;"> <path fill="currentColor" d="M100.28 448H7.4V148.9h92.88zm-46.44-340.6C24 107.4 0 83.35 0 54.2 0 25 24 0 53.84 0 83.64 0 107 25 107 54.2c0 29.1-23.36 53.2-53.16 53.2zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.2-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.68V148.9h88.98v40.8h1.3c12.4-23.5 42.68-48.2 87.86-48.2 94 0 111.4 61.9 111.4 142.3V448z"> </path> </svg>{% endif %}{% if network == 'github' %}<svg aria-hidden="true" focusable="false" data-prefix="fab" data-icon="github" class="svg-inline--fa fa-github fa-w-16" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512" style="width:100%; height:100%;"> <path fill="currentColor" d="M165.9 397.4c0 2-2.3 3.6-5.2 3.6-2.9 0-5.2-1.6-5.2-3.6 0-2 2.3-3.6 5.2-3.6 2.9 0 5.2 1.6 5.2 3.6zm-33.2-9.4c-.7 1.6 1 3.4 3.8 4.1 2.7.7 5.5-.1 6.2-1.7.7-1.6-1-3.4-3.8-4.1 -2.8-.7-5.5.1-6.2 1.7zm44.8-1.7c-2.9.8-4.9 2.6-4.7 4.1.3 1.5 2.8 2 5.7 1.2 2.9-.8 4.9-2.6 4.7-4.1-.3-1.5-2.8-2-5.7-1.2zm55 23.6c-2.8.9-4.6 2.8-4 4.1.6 1.3 3.3 1.6 6.1.7 2.8-.9 4.6-2.8 4-4.1-.6-1.3-3.3-1.6-6.1-.7zM248 8C111 8 0 119 0 256c0 110.3 71.3 204.1 170.2 237.2 12.4 2.3 16.9-5.4 16.9-12v-44c-69.2 15-83.9-33.5-83.9-33.5-11.3-28.7-27.6-36.3-27.6-36.3-22.5-15.4 1.7-15.1 1.7-15.1 24.9 1.7 38 25.6 38 25.6 22.1 37.8 58 26.9 72.2 20.5 2.2-15.9 8.7-26.9 15.8-33.1-55.3-6.3-113.4-27.6-113.4-122.9 0-27.2 9.7-49.5 25.6-66.9-2.6-6.3-11.1-31.7 2.4-66.2 0 0 20.9-6.7 68.5 25.5 19.9-5.5 41.2-8.2 62.4-8.3 21.2.1 42.5 2.8 62.4 8.3 47.6-32.2 68.5-25.5 68.5-25.5 13.5 34.5 5 59.9 2.4 66.2 15.9 17.4 25.6 39.7 25.6 66.9 0 95.5-58.2 116.5-113.6 122.7 8.9 7.7 16.9 22.9 16.9 46.2v68.5c0 6.6 4.4 14.3 17 12C424.7 460.1 496 366.3 496 256 496 119 385 8 248 8z"> </path> </svg>{% endif %}{% if network == 'instagram' %}<svg aria-hidden="true" focusable="false" data-prefix="fab" data-icon="instagram" class="svg-inline--fa fa-instagram fa-w-14" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" style="width:100%; height:100%;"> <path fill="currentColor" d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9 114.9-51.3 114.9-114.9S287.7 141 224.1 141zm0 189.6c-41.2 0-74.7-33.5-74.7-74.7 0-41.2 33.5-74.7 74.7-74.7 41.2 0 74.7 33.5 74.7 74.7 0 41.2-33.5 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.9-26.9 26.9s-26.9-12-26.9-26.9 12-26.9 26.9-26.9 26.9 12 26.9 26.9zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9s-58-34.5-93.9-36.2c-37-2.1-148-2.1-185 0-35.8 1.7-67.6 9.9-93.9 36.2S2 127.6.3 163.5c-2.1 37-2.1 148 0 185 1.7 35.9 9.9 67.7 36.2 93.9s58 34.5 93.9 36.2c37 2.1 148 2.1 185 0 35.9-1.7 67.7-9.9 93.9-36.2 26.3-26.2 34.5-58 36.2-93.9 2.1-37 2.1-147.9 0-184.9zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z"> </path> </svg>{% endif %}
</a>
{% endfor %}
</div>
{% endif %}
</div>
</article>
{%- endmacro %}

{% macro team(members) -%}
<div class="roster-list">
{% for entry in members %}
{% set person = (leads.cert | selectattr('id', 'equalto', entry.ref) | first) if entry.ref else entry %}
<div>
{% if person.id %}{{ portrait(person) }}{% else %}<span class="roster-initials" aria-hidden="true">{{ person.name.split()[0][0] }}{{ person.name.split()[-1][0] }}</span>{% endif %}
<div><strong>{{ person.name | e }}</strong><span>{{ entry.position | e }}</span>
{% if person.short_bio and not entry.ref %}<small>{{ person.short_bio | e }}</small>{% endif %}</div>
</div>
{% endfor %}
</div>
{%- endmacro %}

<div class="roster">
<header>
<div><small>2026–27</small><h1>Leadership</h1></div>
<a href="alumni/">Meet our alumni →</a>
</header>

<section id="executive-leads">
<h2>Executive &amp; Operations</h2>
<div class="roster-grid" id="operation-leads">
{% for person in leads.executive + leads.operation %}
{{ card(person) }}
{% endfor %}
</div>
</section>

<section id="competition-leads">
<h2>Competition Leads</h2>
<div class="roster-grid">
{% for person in leads.competition %}
{{ card(person) }}
{% endfor %}
</div>
<div class="roster-teams">
{% for lead in leads.competition if lead.avionics or lead.payload %}
<div>
<h3>{{ lead.position }} Subleads</h3>
{{ team(lead.avionics or lead.payload) }}
</div>
{% endfor %}
</div>
</section>

<section id="research-development-leads">
<h2>Research &amp; Development</h2>
<div class="roster-rd">
{% for lead in leads.rnd %}
{{ card(lead) }}
{{ team(lead.tvc) }}
{% endfor %}
</div>
</section>

<section id="rocket-certification-leads">
<h2>Level 1 Certification</h2>
<div class="roster-cert">
{% for person in leads.cert %}
{{ card(person) }}
{% endfor %}
</div>
</section>
<a class="roster-alumni" href="alumni/">Meet our alumni →</a>
</div>
