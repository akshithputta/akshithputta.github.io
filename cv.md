---
layout: page
title: cv
permalink: /cv/
---
<!--
  CV PLACEHOLDER
  When the CV is ready:
    1. Save the PDF as assets/pdf/cv.pdf
    2. Replace the placeholder note below with the CV content (or keep just the download link).
-->

{% assign cv_pdf = site.static_files | where: "path", "/assets/pdf/cv.pdf" | first %}
{% if cv_pdf %}
<p class="cv-download">
  <a class="btn" href="{{ '/assets/pdf/cv.pdf' | relative_url }}" target="_blank" rel="noopener noreferrer"><i class="fas fa-file-pdf"></i>&nbsp; Download CV (PDF)</a>
</p>
{% endif %}

<div class="placeholder-note">
  <i class="fas fa-hammer"></i> A full CV is coming soon. In the meantime, please see my
  <a href="{{ '/publications/' | relative_url }}">publications</a> or reach me by
  <a href="mailto:{{ site.email }}">email</a>.
</div>

## Education

<div class="cv-entry">
  <div class="cv-date">Present</div>
  <div class="cv-body"><strong>The University of Texas at Austin</strong><br><span class="cv-sub">Undergraduate student</span></div>
</div>

## Research Experience

<div class="cv-entry">
  <div class="cv-date">Present</div>
  <div class="cv-body"><strong>Research Assistant</strong>, The University of Texas at Austin<br><span class="cv-sub">Advised by Elias Stengel-Eskin</span></div>
</div>

<div class="cv-entry">
  <div class="cv-date"></div>
  <div class="cv-body"><strong>Research Affiliate</strong>, IDIR Lab, The University of Texas at Arlington<br><span class="cv-sub">Data-driven fact-checking with Chengkai Li</span></div>
</div>

## Publications

See the [publications]({{ '/publications/' | relative_url }}) page.
