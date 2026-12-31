---
layout: about
title: about
permalink: /
subtitle:

profile:
  align: right
  image: prashant_gokhale.jpg
  image_circular: false # crops the image to make it circular
  more_info:

selected_papers: false # includes a list of papers marked as "selected={true}"
social: false # includes social icons at the bottom of the page

announcements:
  enabled: false # includes a list of news items
  scrollable: true # adds a vertical scroll bar if there are more than 3 news items
  limit: 5 # leave blank to include all the news in the `_news` folder

latest_posts:
  enabled: false
  scrollable: true # adds a vertical scroll bar if there are more than 3 new posts items
  limit: 3 # leave blank to include all the blog posts
---

<link rel="stylesheet" href="{{ '/assets/css/homepage.css' | relative_url }}?v=2">
<script type="module" src="{{ '/assets/js/homepage.js' | relative_url }}"></script>

I am a PhD student in Computer Science at the [University of Wisconsin-Madison](https://www.cs.wisc.edu/), where I am grateful to work with [Sandeep Silwal](https://sandeepsilwal.com/) and [Misha Khodak](https://pages.cs.wisc.edu/~khodak/). Feel free to email me at [prashant.gokhale@wisc.edu](mailto:prashant.gokhale@wisc.edu).

**I study modern machine learning, with a particular interest in the algorithmic challenges of training and using large language models at scale.** I enjoy building theory around questions that arise in practice. I especially like to think about problems involving embeddings or geometry or with an algorithmic flavor.
{: .research-interests}

For example, we developed a [framework for dynamic estimation](https://arxiv.org/abs/2606.23655) that, among other things, lets us track the Hessian spectrum more efficiently during training. In another project, we studied how many dimensions an embedding needs for [hierarchical retrieval](https://arxiv.org/abs/2606.18520), where a search for “dogs” should also turn up articles about poodles. We also worked on [robust approximate furthest neighbor search](https://arxiv.org/abs/2605.16618), showing that queries can be answered in sublinear time even when they depend on earlier answers.

Clearly, 2026 has been a whirlwind year for theorists! Most of my [earlier work](#publications) was in theoretical computer science. I also worked on two [AI-assisted number theory](https://arxiv.org/html/2609.24412v1#S1.SS4) projects back when it was still clear who was assisting whom. My coauthors and I checked the arguments and wrote them up. (Back then, we were quite happy with a theorem that didn’t come with a million-dollar prize.)

That was fun, but it convinced me that there’s no going back to the way we used to do theory. These days, I focus on problems that arise in practice, often going back and forth between theory and experiments. I also care a lot about choosing good problems, finding simple, clean arguments, and explaining them well in my papers and talks.

I’ve been lucky to work with some wonderful collaborators who’ve taught me a great deal about how to do research and helped shape my taste in problems.

Before coming to Madison, I completed a research master's in Computer Science at the [University of Waterloo](https://uwaterloo.ca/) and studied mathematics as an undergrad at the [Indian Institute of Science, Bangalore](https://iisc.ac.in/).

**I am actively looking for Summer 2027 internships.**
{: .internship-notice}

## News
{: style="scroll-margin-top: 5rem;"}

<dl style="display: grid; grid-template-columns: max-content 1fr; gap: 0.5rem 1rem; margin-bottom: 1.5rem;">
  <dt style="font-weight: 500;"><time datetime="2026-12">Dec 2026</time></dt>
  <dd style="margin: 0;"><a href="https://arxiv.org/abs/2606.23655">Dynamic Estimation of Slowly Varying Sequences</a> <span style="white-space: nowrap;">accepted at ICLR 2027.</span></dd>
  <dt style="font-weight: 500;"><time datetime="2026-11">Nov 2026</time></dt>
  <dd style="margin: 0;">I passed my qualifying exam! [<a href="{{ '/assets/pdf/qual-2026.pdf' | relative_url }}" aria-label="Slides from my qualifying exam (PDF)">Slides</a>]</dd>
  <dt style="font-weight: 500;"><time datetime="2026-10">Oct 2026</time></dt>
  <dd style="margin: 0;">I gave a lightning talk at the SACM Research Symposium.</dd>
  <dt style="font-weight: 500;"><time datetime="2026-08">Aug 2026</time></dt>
  <dd style="margin: 0;">I attended the <a href="https://dravy.ttic.edu/lamp26.html">LAMP workshop on ML-assisted theory</a> at TTIC.</dd>
  <dt style="font-weight: 500;"><time datetime="2026-07">Jul 2026</time></dt>
  <dd style="margin: 0;">I attended TTIC’s <a href="https://sandeepsilwal.com/SublinearDP">workshop on differential privacy and sublinear algorithms</a>.</dd>
  <dd style="margin: 0; grid-column: 2;">I gave a talk at <a href="https://learningtheory.org/colt2026/program.html">COLT 2026</a> in San Diego. [<a href="{{ '/assets/pdf/colt-2026.pdf' | relative_url }}" aria-label="Slides from my COLT 2026 talk (PDF)">Slides</a>]</dd>
  <dt style="font-weight: 500;"><time datetime="2026-06">Jun 2026</time></dt>
  <dd style="margin: 0;">I presented a poster at <a href="https://www.midwest-ml.org/2026/">MMLS 2026</a> and received a travel award.</dd>
  <dt style="font-weight: 500;"><time datetime="2026-05">May 2026</time></dt>
  <dd style="margin: 0;"><a href="https://arxiv.org/abs/2606.18520">Compact Geometric Representations of Hierarchies</a> <span style="white-space: nowrap;">accepted at COLT 2026.</span></dd>
  <dt style="font-weight: 500;"><time datetime="2026-04">Apr 2026</time></dt>
  <dd style="margin: 0;"><a href="https://arxiv.org/abs/2605.16618">Adversarially Robust Approximate Furthest Neighbor</a> <span style="white-space: nowrap;">accepted at ICML 2026.</span></dd>
  <dd style="margin: 0; grid-column: 2;">I received the Summer Fellowship for first-year graduate students.</dd>
  <dt style="font-weight: 500;"><time datetime="2025-08">Aug 2025</time></dt>
  <dd style="margin: 0;">I received the First Year CS Department Scholarship at UW–Madison.</dd>
</dl>

<section id="publications" markdown="1">
<div class="publication-heading">
  <h2 id="selected-publications" aria-live="polite">Selected Publications</h2>
  <button id="publication-view" type="button" aria-controls="publications" hidden>All publications</button>
</div>

1. {: data-published="2027-04"}**Dynamic Estimation of Slowly Varying Sequences** <span style="color: var(--global-theme-color); font-weight: 600; white-space: nowrap;">[ICLR 2027]</span>

   <u>Prashant Gokhale</u>, <a href="https://pages.cs.wisc.edu/~khodak/" style="color: inherit; text-decoration: none;">Mikhail Khodak</a>, and <a href="https://sandeepsilwal.com/" style="color: inherit; text-decoration: none;">Sandeep Silwal</a>

   [[arXiv](https://arxiv.org/abs/2606.23655)] [[Conference](https://iclr.cc/Conferences/2027)]

2. {: data-published="2026-06"}**Compact Geometric Representations of Hierarchies** <span style="color: var(--global-theme-color); font-weight: 600; white-space: nowrap;">[COLT 2026]</span>

   <u>Prashant Gokhale</u>, <a href="https://people.csail.mit.edu/indyk/" style="color: inherit; text-decoration: none;">Piotr Indyk</a>, Yuhao Liu, <a href="https://sandeepsilwal.com/" style="color: inherit; text-decoration: none;">Sandeep Silwal</a>, Tony Wang, and Haike Xu

   [[arXiv](https://arxiv.org/abs/2606.18520)] [[Conference](https://learningtheory.org/colt2026/accepted.html)]

3. {: data-published="2026-07"}**Adversarially Robust Approximate Furthest Neighbor** <span style="color: var(--global-theme-color); font-weight: 600; white-space: nowrap;">[ICML 2026]</span>

   Kiarash Banihashem, Jeff Giliberti, <u>Prashant Gokhale</u>, Samira Goudarzi, <a href="https://www.cs.umd.edu/~hajiagha/" style="color: inherit; text-decoration: none;">MohammadTaghi Hajiaghayi</a>, Yuhao Liu, Morteza Monemizadeh, and <a href="https://sandeepsilwal.com/" style="color: inherit; text-decoration: none;">Sandeep Silwal</a>

   [[arXiv](https://arxiv.org/abs/2605.16618)] [[Conference](https://icml.cc/virtual/2026/poster/65401)]

## AI-assisted mathematics

1. {: data-published="2026-10"}**Error Term Estimates for Sets of Remainders** <span style="color: var(--global-theme-color); font-weight: 600; white-space: nowrap;">[Preprint 2026]</span>

   <a href="https://scholar.google.com/citations?user=eKvGLrgAAAAJ&amp;hl=en" style="color: inherit; text-decoration: none;">Omkar Baraskar</a>, <u>Prashant Gokhale</u>, <a href="https://sarvu78.github.io/sarvagya-jain-website/" style="color: inherit; text-decoration: none;">Sarvagya Jain</a>, and <a href="https://scholar.google.com/citations?user=PZGyO9UAAAAJ&amp;hl=en" style="color: inherit; text-decoration: none;">Adam Kieżun</a>

   [[arXiv](https://arxiv.org/abs/2610.04993)]

2. {: data-published="2026-09"}**Asymptotic Behavior of Iterated Sets of Remainders** <span style="color: var(--global-theme-color); font-weight: 600; white-space: nowrap;">[Preprint 2026]</span>

   <a href="https://scholar.google.com/citations?user=eKvGLrgAAAAJ&amp;hl=en" style="color: inherit; text-decoration: none;">Omkar Baraskar</a>, <u>Prashant Gokhale</u>, <a href="https://sarvu78.github.io/sarvagya-jain-website/" style="color: inherit; text-decoration: none;">Sarvagya Jain</a>, and <a href="https://scholar.google.com/citations?user=PZGyO9UAAAAJ&amp;hl=en" style="color: inherit; text-decoration: none;">Adam Kieżun</a>

   [[arXiv](https://arxiv.org/abs/2609.24412)]
{: start="4"}

## Other Publications

1. {: data-published="2026-01"}**Using Ray-Shooting Queries for Sublinear Algorithms for Dominating Sets in RDV Graphs** <span style="color: var(--global-theme-color); font-weight: 600; white-space: nowrap;">[SOFSEM 2026]</span>

   <a href="https://cs.uwaterloo.ca/~biedl/" style="color: inherit; text-decoration: none;">Therese Biedl</a> and <u>Prashant Gokhale</u>

   [[arXiv](https://arxiv.org/abs/2601.04626)] [[Conference](https://sofsem.uj.edu.pl/)]

2. {: data-published="2025"}**Finding Maximum Matchings in RDV Graphs Efficiently** <span style="color: var(--global-theme-color); font-weight: 600; white-space: nowrap;">[CCCG 2024 / CGT 2025]</span>

   <a href="https://cs.uwaterloo.ca/~biedl/" style="color: inherit; text-decoration: none;">Therese Biedl</a> and <u>Prashant Gokhale</u>

   Among invited best papers to the special issue of *Computing in Geometry and Topology*

   [[arXiv](https://arxiv.org/abs/2406.03632)] [[Journal](https://doi.org/10.57717/cgt.v5i2.72)]

3. {: data-published="2023"}**Improved and Generalized Algorithms for Burning a Planar Point Set** <span style="color: var(--global-theme-color); font-weight: 600; white-space: nowrap;">[WALCOM 2023]</span>

   <u>Prashant Gokhale</u>, Mark Keil, and Debajyoti Mondal

   [[arXiv](https://arxiv.org/abs/2209.13024)] [[Conference](https://link.springer.com/book/10.1007/978-3-031-27051-2)]
{: start="6"}

</section>

<small>Author ordering is alphabetical by last name unless stated otherwise.</small>
