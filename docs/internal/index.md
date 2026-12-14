---
description: Find the team calendar, Slack channels, Notion pages, shared files and Slugworks training.
title: Member Resources
hide:
  - navigation
  - toc
  - footer
---

{% macro resource(url, title, description, icon) -%}
<a href="{{ url | e }}">
<svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="{{ icon }}"/></svg>
<strong>{{ title }} ↗</strong><span>{{ description }}</span>
</a>
{%- endmacro %}

{% macro group(name, channel, channel_id, wiki='') -%}
<div>
<a href="https://rocketslug.slack.com/archives/{{ channel_id }}" aria-label="{{ name }} on Slack"><strong>{{ name }}</strong><span>#{{ channel }}</span></a>
{% if wiki %}<a href="https://app.notion.com/p/{{ wiki }}" aria-label="{{ name }} on Notion">Notion ↗</a>{% endif %}
</div>
{%- endmacro %}

<div class="members">
<header>
<h1>Member Resources</h1>
<p>New to Rocket Team? <a href="https://rocketslug.slack.com/signup">Join Slack ↗</a> and check <a href="https://rocketslug.slack.com/archives/C7C700L1Z">#announcements</a> for your first meeting.</p>
</header>
<nav class="member-links" aria-label="Member shortcuts">
{{ resource('https://rocketslug.slack.com/', 'Slack', 'Member sign-in', 'M10 3 6 21M18 3l-4 18M4 9h17M3 15h17') }}
{{ resource('https://ucscrocketry.notion.site/?v=0e5418b1384643f5a15afb6b2e7cc674', 'Notion', 'Public portal', 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14') }}
{{ resource('https://drive.google.com/drive/folders/0AGy892TQV5vxUk9PVA', 'Team Drive', 'By invitation', 'M2 7V5a1 1 0 0 1 1-1h6l3 3h9a1 1 0 0 1 1 1v11a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V7h10') }}
{{ resource('https://canvas.ucsc.edu/enroll/BY6H77', 'Slugworks', 'Canvas training', 'M12 2 3 6v6q0 6 9 10 9-4 9-10V6L12 2ZM8 12l3 3 5-6') }}
</nav>
<nav class="member-jumps" aria-label="On this page">
<a href="#calendar">Calendar ↓</a>
<a href="#teams">Channels ↓</a>
<a href="#onboarding">Onboarding ↓</a>
</nav>

<div class="member-main">
<section id="calendar">
<div class="member-heading">
<h2>Team calendar</h2>
<a href="https://calendar.google.com/calendar/u/0?cid=MzE0NnRvaXNuZmhqYnEyY3N1cHI4ZTZyam9AZ3JvdXAuY2FsZW5kYXIuZ29vZ2xlLmNvbQ">Add to Google Calendar ↗</a>
</div>
<p>Pacific time. Check Slack for schedule changes during breaks.</p>
<iframe title="UCSC Rocket Team calendar" data-calendar="https://calendar.google.com/calendar/embed?src=3146toisnfhjbq2csupr8e6rjo%40group.calendar.google.com&amp;ctz=America%2FLos_Angeles" loading="lazy" height="540"></iframe>
<a class="calendar-link" href="https://calendar.google.com/calendar/embed?src=3146toisnfhjbq2csupr8e6rjo%40group.calendar.google.com&amp;ctz=America%2FLos_Angeles">Open calendar in a full window ↗</a>
</section>

<section id="teams">
<h2>Team channels</h2>
<p>Ask your <a href="../leadership/">lead</a> for access to the team Drive and your group’s Notion workspace.</p>
<div class="member-groups">
{{ group('Vehicle','vehicle','C7F3CLWNQ','15aae69b35244ab5aef10baa1eedcfa4') }}
{{ group('Payload','payload','CCCJU7996','c83cbb770ebf412f80de1b554c0ae4d6') }}
{{ group('Avionics','meowvionics-general','C090GNZ20LS','f183bf027076476b9749a09970a9134f') }}
{{ group('Simulations','simulation','C066CC26FQR','299fc7388f6b8099afb6fd5ef5f8d78b') }}
{{ group('TVC','tvc-project','C06283E1ANN','3e3fc7388f6b80c3ab13dec48b28f4c0') }}
{{ group('Liquids','liquids-project','C06VCF239GA','3e3fc7388f6b80c3ab13dec48b28f4c0') }}
{{ group('Level 1 certification','level-1-certifications','C03B9K3P073') }}
{{ group('Outreach','outreach','C063LBDC2TW') }}
</div>
</section>
</div>

<section id="onboarding">
<h2>Getting started</h2>
<div>
<div><h3>Before your first shop meeting</h3>
<p>Complete the 2026–27 <a href="https://canvas.ucsc.edu/enroll/BY6H77">Slugworks Canvas training</a> through the Club Hub module and attend the required walkthrough. Renew your access each academic year.</p></div>
<div><h3>Choose your workshops</h3>
<p>Ask your lead which workshops your team requires. The <a href="https://ucscrocketry.notion.site/Onboarding-3c2fc7388f6b80a0ac57ca0a09b881e0?pvs=25">onboarding guide</a> covers CAD, Git and OpenRocket, including how to complete the workshops on your own.</p></div>
</div>
</section>
<section class="member-heading member-contribute" id="contribution-guide">
<h2>Help improve this site</h2>
<div><a href="contributing/">Contribution guide →</a> <a href="https://github.com/UCSCRocketry/rocket-site">GitHub ↗</a></div>
</section>
</div>
