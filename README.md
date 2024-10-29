# Sokora Legal Files and Documents Repository
Hello contributor or translator! Welcome to the new home for all of Sokora's legal files. We kindly ask you to only commit if you're allowed to do so by ThatFrogdev **(@m_0342sa)** or MrSerge01 **(@goos.exe)** or if you're a translator.

All files you sent in are already populated in the new structure with the new Markdown format. Please keep them and do not delete or modify them. We like to keep track of our version history. If you make a change, please export a **NEW** PDF file and upload it, naming it according to the naming structure of the other files. The date should ALWAYS be the same as mentioned in the document under "Last updated". (Tip: if you download Obsidian you can do Ctrl + P > Export as PDF. Be sure to turn off "Include file name as title" though!)

## How do I work with this new format?
Here is a very basic template you should follow:

```md
<!-- START -->
# << Document Title: Privacy Policy, ToS (or maybe something else?) in your local language >>
<small> << LAST UPDATED IN YOUR LOCAL LANGUAGE >> << DATE >> </small>

<!-- START -->
<< INTRO TEXT IN YOUR LOCAL LANGUAGE >>
<!-- END -->

<!-- START(<< SHORT VERSION OF HEADER TITLE IN YOUR LOCAL LANGUAGE >>) -->
# << Long Version of Header Title in your Local Language >>
Text in your Local Language

<!-- START(<< SHORT VERSION OF SUBHEADER TITLE IN YOUR LOCAL LANGUAGE >>) -->
## Subheader in your Local Language
Text in your Local Language

<!-- END(<< SHORT VERSION OF HEADER TITLE IN YOUR LOCAL LANGUAGE >>) -->
<!-- END(<< SHORT VERSION OF SUBHEADER TITLE IN YOUR LOCAL LANGUAGE >>) -->
<!-- END -->
```

But it is probably the best to just give an example. Here, I've elaborated a bit with comments (note that the `//` marking actually isn't Markdown, though). This is an example way of how this template should be filled in:

```md
<!-- START --> // Start of the document
# A Random Document
<small> Last updated on 29/10/24 </small> // Subtitle

<!-- START --> // Start of the introduction
Hiya. This is some introduction text that's definitely supposed to be here.
<!-- END --> // End of the introduction

<!-- START(Some Header) --> // Start of a header
# This is the long name of some header
Some legal rules and obligations will come here.

<!-- START(Some Subheader) --> // Start of a subheader
## This is the long name of some
Some additions on the legal rules and obligations will come here.

// All close tags of the headers we opened. Be sure this is in the right order!
<!-- END(Some Subheader) -->
<!-- END(Some Header) -->
<!-- END --> // This is, again, the end of the document.
```
## Translating Best Practices
Thank you for helping us translate these files in as many languages as possible! When translating, I kindly ask you to take note of the following things:

* For the "Last updated" date, please use the date when the last revision to the Terms were made in `en_US`. You may change "Last updated" to your language equivalent, though.
* Please update your translation as fast as possible and turn notifications for commits on so you stay up-to-date on when to translate.
* If something is worded differently in your own language, you may use that. However, make sure to sound as professionally as possible and try to stay as close to the original meaning because otherwise it's easier to find loopholes.
* **DO NOT CHANGE ANY AMOUNTS (like money) TO YOUR LOCAL EQUIVALENT**
* DO NOT change any names UNLESS this is common for other programs in your local language (like French or Afrikaans)

## What to do when text is prefixed with a "%" and then English text?
This means a change was made when you last checked your translation. When you see this, please translate the text to your local language as quickly as possible. 