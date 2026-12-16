# Sokora Legal Files and Documents Repository
Hello contributor or translator! Welcome to the new home for all of Sokora’s legal files. We kindly ask you to only commit if you're allowed to do so by MrSerge01 **(@goos.exe)** or if you're a translator.

All legal documents (currently just two) are written in Markdown in their respective folder. Said Markdown files follow a tiny set of rules you have to keep in mind while translating.
## How to translate a document?
All files look like this:

```md
---
disclaimer: << TEXT >>
last_updated: << TEXT >>
last_review: << VERSION >>
---
# << DOC. TITLE: Privacy Policy or ToS in your local language >>
<< TEXT >>

## << FULL HEADER TITLE IN YOUR LOCAL LANGUAGE >> ()
<< TEXT >>

## << FULL… >> (<< SHORT VERSION TITLE IN YOUR LOCAL LANGUAGE >>)
<< TEXT >>
```

First is a tiny list of values encased in dashes (“front-matter“). Within this front-matter, you have to write the following for each key:

| Key            | What to put                                                                                                        |
| -------------- | ------------------------------------------------------------------------------------------------------------------ |
| `disclaimer`   | The English word “disclaimer“ in your language, assuming it’ll be used as a header.                                |
| `last_updated` | The English words “last updated“ in your language, assuming they go after a colon (e.g. “Last updated: 11/11/2011) |

Headings have parenthesis, sometimes empty sometimes not, they contain the short name of a section. E.g., `What information we collect about you (Information collected)`. Empty parenthesis, `()`, mean the short title is the same as the long title (since some things simply cannot be shortened further). When referencing a section (to say, e.g, "See this section"), use the short name if available.

The rest is simple, you have regular markdown text you have to translate ;)

- Translate everything :D
- Make sure that formatting and line breaks match the original document.
- Wherever you see a $ followed by a number, don’t change it.

If anything raises a doubt, just ask.
## Translating Best Practices
Thank you for helping us translate these files in as many languages as possible! When translating, I kindly ask you to take note of the following things:

* If something is worded differently in your own language, you may use that. However, make sure to sound as professionally as possible and try to stay as close to the original meaning because otherwise it's easier to find loopholes
* If your language has different wording for addressing someone in a formal or informal way (like Spanish), always use the formal way
* Make use of proper Unicode as your language intends. A good example of this is quotes, instead of using your keyboard’s generic quote character ("hello"), use your language’s appropriate Unicode entities: “hello“ for English, «hola» for Spanish, „hallo“ for German, and so on, and same for any other writing symbol.
* DO NOT CHANGE ANY AMOUNTS (like money) TO YOUR LOCAL EQUIVALENT
* DO NOT change any names UNLESS this is common for other programs in your local language (like French or Afrikaans)
