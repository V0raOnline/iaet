/*
  IAET  ·  https://v0raonline.github.io/iaet/
  Copyright (c) 2026 V0ra (v0raonline)
  Licencia CC BY-NC-SA 4.0 — sin fines comerciales. https://creativecommons.org/licenses/by-nc-sa/4.0/

  Datos públicos del expediente ACML-0173, en inglés. Fichero generado: no editar a mano.
*/
window.MISION = {
  "actualizado": "2026-11-11",
  "proveedores": [
    {
      "id": "chatgpt",
      "nombre": "ChatGPT (OpenAI)",
      "via": "Export from Settings and Privacy Portal (privacy.openai.com)",
      "formato": "ZIP with nested zips: conversations in JSON, .dat files by file_id",
      "trae": "Conversations, uploaded attachments and some of the generated images",
      "falta": "173 generated images that the gallery does show (171 of them in Projects), also missing from the export they launched themselves after receiving the list. No tool messages at all: not image, not search, not any other",
      "estado": "rojo",
      "estadoTexto": "Complaint open",
      "ultimoExport": "2026-11-13"
    },
    {
      "id": "grok",
      "nombre": "Grok / Imagine (xAI)",
      "via": "Account data export (accounts.x.ai). The Privacy Portal’s “Access your data” redirects to that same export. Formal route: email to the DPO and to the EU representative",
      "formato": "ZIP with JSON (prod-grok-backend.json) and a folder of files",
      "trae": "Conversations, projects and a list of “media posts”",
      "falta": "The media posts arrive as links to grok.com: of 186, only 16 include the file; 76 have no prompt. The list stops in May 2026 even though the export is from October",
      "estado": "rojo",
      "estadoTexto": "Notice sent",
      "ultimoExport": "2026-11-09"
    },
    {
      "id": "copilot",
      "nombre": "Copilot (Microsoft)",
      "via": "Microsoft privacy dashboard → Copilot: four export buttons, one per product, which download a CSV on the spot",
      "formato": "Four text CSVs with different columns and date formats",
      "trae": "The text of the conversations, split between two files that do not match: the app history covers about 18 months and the Copilot Chat one goes up to April 2025",
      "falta": "Not a single image, although Microsoft’s help says the images come embedded in Base64 (data:image) inside the CSV. Messages older than about 18 months disappear from the app history",
      "estado": "rojo",
      "estadoTexto": "Formal request sent",
      "ultimoExport": "2026-11-09"
    },
    {
      "id": "suno",
      "nombre": "Suno",
      "via": "Privacy Center (linked from suno.com/privacy), access and portability for the EU",
      "formato": "Not yet checked",
      "trae": "Not yet checked",
      "falta": "Not yet checked",
      "estado": "ambar",
      "estadoTexto": "Export requested",
      "ultimoExport": null
    },
    {
      "id": "flow",
      "nombre": "Flow Music (Google)",
      "via": "Two official routes: in the app, Songs → tick songs one by one (there is no “select all”, no Shift + click for a range, no drag selection: checked on 9 Nov) → Download (zip); and Google Takeout → “Flow”. Flow Music does not appear under its own name in Takeout, but the Google Flow help says its export includes audio (.wav), prompts and metadata",
      "formato": "Takeout: structure JSON, a media/ folder and one _metadata.json per file (according to the help)",
      "trae": "Takeout of “Flow”: nothing (“No data found”, under 1 MB)",
      "falta": "All the songs. The only route is to tick them one at a time in the app",
      "estado": "rojo",
      "estadoTexto": "Takeout empty",
      "ultimoExport": null
    },
    {
      "id": "claude",
      "nombre": "Claude (Anthropic)",
      "via": "Settings → Privacy → Export data. Lets you choose the period (all, 30 days, 90 days or custom) and says what it includes: conversations, users and projects. Link by email, valid for 24 hours",
      "formato": "A JSON manifest with 6 single-use links that expire after 24 h: metadata, projects, memories, feedback, artifacts and conversations (237 MB in total)",
      "trae": "273 conversations, projects, memories and 25 artifacts with their versions and their resources (images, audio). For uploaded documents (txt, pdf, docx), the extracted text",
      "falta": "The files you uploaded: 1,167 cited by name and id (765 PNG) and none included",
      "estado": "ambar",
      "estadoTexto": "Control, with one gap",
      "ultimoExport": "2026-11-09"
    },
    {
      "id": "substack",
      "nombre": "Substack",
      "via": "Publication settings → Export (one per publication), and by email, with a GDPR request, whatever the export leaves out",
      "formato": "Export: ZIP with posts.csv, one HTML file per entry, statistics and subscriber CSVs. GDPR request: a CSV of notes, comments and images and an encrypted ZIP with the images",
      "trae": "Articles, podcasts, pages and subscribers in the export; notes, replies, comments and uploaded images through the GDPR request, delivered in two days",
      "falta": "Only the answer on how long they keep what is deleted",
      "estado": "ambar",
      "estadoTexto": "Delivered; one answer missing",
      "ultimoExport": "2026-11-13"
    }
  ],
  "plazos": [
    {
      "prov": "chatgpt",
      "desde": "2026-11-07",
      "vence": "2026-12-07",
      "base": "Art. 12.3 GDPR: one month from the request"
    },
    {
      "prov": "suno",
      "desde": "2026-11-09",
      "vence": "2026-12-09",
      "base": "Art. 12.3 GDPR: one month from the request"
    },
    {
      "prov": "grok",
      "desde": "2026-11-09",
      "vence": "2026-12-09",
      "base": "Art. 12.3 GDPR: one month from the notice"
    },
    {
      "prov": "copilot",
      "desde": "2026-11-09",
      "vence": "2026-12-09",
      "base": "Art. 12.3 GDPR; Microsoft announces “a 30-day period”"
    },
    {
      "prov": "substack",
      "desde": "2026-11-11",
      "vence": "2026-12-11",
      "base": "Art. 12.3 GDPR; Substack undertakes to reply within one month (extendable by two)"
    }
  ],
  "eventos": [
    {
      "fecha": "2026-10-21",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "Found that images are missing from the ChatGPT export"
    },
    {
      "fecha": "2026-11-05",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "Cross-check with the web library: 62 generated images that are in no export"
    },
    {
      "fecha": "2026-11-07",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "What is generated inside Projects reaches neither the library nor the export; the /images gallery does list it"
    },
    {
      "fecha": "2026-11-07",
      "prov": "chatgpt",
      "tipo": "envio",
      "texto": "Complaint sent: error report on the website and GDPR request (arts. 15 and 20) on the Privacy Portal"
    },
    {
      "fecha": "2026-11-08",
      "prov": "chatgpt",
      "tipo": "respuesta",
      "texto": "Reply: the Settings export “may only include references”; they refer to the Privacy Portal"
    },
    {
      "fecha": "2026-11-08",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "The Privacy Portal export arrives: the same ones are missing. 173 by content, 171 from Projects, 0 messages from the image tool"
    },
    {
      "fecha": "2026-11-08",
      "prov": "chatgpt",
      "tipo": "envio",
      "texto": "Second reply sent with examples and the list of the 173"
    },
    {
      "fecha": "2026-11-09",
      "prov": "chatgpt",
      "tipo": "respuesta",
      "texto": "Reply with a template on how to download and unzip a zip. It answers none of what was asked"
    },
    {
      "fecha": "2026-11-09",
      "prov": "chatgpt",
      "tipo": "envio",
      "texto": "Third reply: asks for the case to be passed to the DPO and for an inventory of the generations (art. 5.2)"
    },
    {
      "fecha": "2026-11-09",
      "prov": "grok",
      "tipo": "hallazgo",
      "texto": "Analysis of 10 exports: the media posts are only links; 16 of 186 include the file"
    },
    {
      "fecha": "2026-11-09",
      "prov": "copilot",
      "tipo": "hallazgo",
      "texto": "The privacy dashboard CSVs contain no images at all"
    },
    {
      "fecha": "2026-11-09",
      "prov": "grok",
      "tipo": "hallazgo",
      "texto": "The policy of xAI’s bug bounty programme on HackerOne says it openly: “Grok Imagine media is publicly accessible to anyone with the link”. What you generate in Imagine is public, by design, to anyone with the link"
    },
    {
      "fecha": "2026-11-09",
      "prov": "suno",
      "tipo": "envio",
      "texto": "Access and portability request sent from the Privacy Center"
    },
    {
      "fecha": "2026-11-09",
      "prov": "copilot",
      "tipo": "hallazgo",
      "texto": "Microsoft’s help says that, if the history includes images, the CSV carries them embedded in Base64"
    },
    {
      "fecha": "2026-11-09",
      "prov": "copilot",
      "tipo": "envio",
      "texto": "The four Copilot histories exported from the privacy dashboard"
    },
    {
      "fecha": "2026-11-09",
      "prov": "flow",
      "tipo": "hallazgo",
      "texto": "Flow Music does not appear in Google Takeout: of 63 products, only “Flow”, the image and video one, is there"
    },
    {
      "fecha": "2026-11-09",
      "prov": "flow",
      "tipo": "envio",
      "texto": "Takeout requested with Flow only, in case it includes anything from Flow Music"
    },
    {
      "fecha": "2026-11-09",
      "prov": "flow",
      "tipo": "respuesta",
      "texto": "Takeout of “Flow” finished in 45 minutes: “Flow (No data found)”, under 1 MB, no download. Flow Music songs are not in Takeout"
    },
    {
      "fecha": "2026-11-09",
      "prov": "claude",
      "tipo": "envio",
      "texto": "New export requested from Settings, for the whole period, as a control"
    },
    {
      "fecha": "2026-11-09",
      "prov": "claude",
      "tipo": "hallazgo",
      "texto": "It arrives in under 40 minutes as a manifest with 6 single-use links. It brings everything Claude generates (artifacts with versions and resources), but not the files the user uploaded: 1,167 cited, none included; of the documents, only the text"
    },
    {
      "fecha": "2026-11-09",
      "prov": "copilot",
      "tipo": "envio",
      "texto": "Formal “Export my data” request sent through Microsoft’s privacy form. Notice: it will be ready within 30 days on the privacy dashboard. The form has no text field and mentions neither Copilot nor images"
    },
    {
      "fecha": "2026-11-09",
      "prov": "copilot",
      "tipo": "hallazgo",
      "texto": "No images in the four CSVs. The app history has lost messages older than about 18 months; the Copilot Chat one, empty in October, now has 1,195 messages"
    },
    {
      "fecha": "2026-11-09",
      "prov": "grok",
      "tipo": "hallazgo",
      "texto": "Asked how to make a complete copy, Grok itself says the zip “usually includes the media” and, for bulk downloads, recommends Chrome extensions that use the open session: exactly what xAI’s terms prohibit"
    },
    {
      "fecha": "2026-11-09",
      "prov": "grok",
      "tipo": "hallazgo",
      "texto": "The “Access your data” option on xAI’s Privacy Portal redirects to the same account export, the incomplete one: there is no separate formal route on the portal"
    },
    {
      "fecha": "2026-11-09",
      "prov": "grok",
      "tipo": "hallazgo",
      "texto": "The download button promises “everything stored across all SpaceXSI products”. The zip includes the file for 16 of 186 media posts"
    },
    {
      "fecha": "2026-11-09",
      "prov": "grok",
      "tipo": "envio",
      "texto": "New export requested from accounts.x.ai (the button that promises “everything stored”)"
    },
    {
      "fecha": "2026-11-09",
      "prov": "grok",
      "tipo": "hallazgo",
      "texto": "The new export arrives within a few hours: the same 186 media posts as in October, the same 16 with a file. It includes the conversation “Download the full content of my account”"
    },
    {
      "fecha": "2026-11-09",
      "prov": "grok",
      "tipo": "hallazgo",
      "texto": "Found another privacy gem in Grok Imagine. xAI has already been notified; we will tell the story when they reply or their deadline runs out"
    },
    {
      "fecha": "2026-11-09",
      "prov": "grok",
      "tipo": "envio",
      "texto": "Notice sent to xAI’s data protection officer, copied to its EU representative and its security team: the incomplete export and a privacy problem that, for now, we are not detailing"
    },
    {
      "fecha": "2026-11-10",
      "prov": "copilot",
      "tipo": "hallazgo",
      "texto": "The formal request appears on the dashboard as “Archiving”. Closing the page that asked you to “stay on this page” did not cancel it"
    },
    {
      "fecha": "2026-11-11",
      "prov": "substack",
      "tipo": "hallazgo",
      "texto": "The Substack export does not include notes or comments, and the images in posts are links to their CDN, not files"
    },
    {
      "fecha": "2026-11-11",
      "prov": "substack",
      "tipo": "hallazgo",
      "texto": "The data exists: the profile shows 892 notes of my own, from 30 Nov 2025 to 11 Nov 2026, with 171 attached images. None of them is in the export"
    },
    {
      "fecha": "2026-11-11",
      "prov": "substack",
      "tipo": "envio",
      "texto": "GDPR request sent by email to the privacy team, copied to its EU representative: it asks for the notes, the comments and the uploaded images (arts. 15.3 and 20) and how long they keep what is deleted (art. 15)"
    },
    {
      "fecha": "2026-11-11",
      "prov": "substack",
      "tipo": "respuesta",
      "texto": "Automatic acknowledgement from the “Standards & Enforcement” team: the privacy mailbox is run by moderation. No case number"
    },
    {
      "fecha": "2026-11-13",
      "prov": "substack",
      "tipo": "respuesta",
      "texto": "Reply in two days: a CSV with 1,854 notes (replies included), 321 comments and the list of images, and a zip with 1,049 of the 1,051 uploaded images. They hand over even what was moderated, with its status. They do not say how long they keep what is deleted"
    },
    {
      "fecha": "2026-11-12",
      "prov": "chatgpt",
      "tipo": "respuesta",
      "texto": "Reply: they have launched a new export themselves from the Privacy Portal (“a few days”). It answers neither the DPO request nor the inventory request"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "The export they launched arrives: the same 173 are missing, 171 from Projects. It only adds the last five days (21 conversations, 86 files)"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "Neither of the two exports includes a single tool message: only user and assistant. Gone are image, web search and the rest. Of the 173, in 94 conversations even the message that generated the image is missing"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "Why they are missing: the export takes the images from the library and from the attachments of the messages it keeps. None of the 173 is in the library, and its message (the tool’s) does not travel"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "The cause: in projects with “Project-only” memory, access to the Library is disabled and cannot be turned on. Whatever is generated there does not go into the library, and therefore not into the export either. Nothing warns you. The six projects where images are lost all have that setting: 167 of the 173. In the other projects 4 of 70 are lost; outside projects, 2 of 448"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "publicacion",
      "texto": "Published on LinkedIn and in a Substack note: the cause, the three-bucket test and the announcement of a tool to check what your export is missing"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "envio",
      "texto": "Fourth reply sent: the export they launched is still incomplete, with the cause and the steps to reproduce it. It asks again for the images, the inventory, whether this is a known limitation and since when, and for the case to be passed to the DPO"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "Reproduced: the same request in a normal chat, in a project with normal memory and in a “Project-only” project. The first two images appear in the library; the one from the “Project-only” project does not"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "Second gap, smaller: 6 images from normal chats or from projects with the library enabled (March to July). They show in the chat, but the “Chat files” panel says there are none, and the export brings neither the image nor the message that contained it"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "Two OpenAI views that do not match: the test image from the “Project-only” project appears in “My images” (/images) and not in the library. The export follows the library"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "Third gap: 88 library files, not deleted, that the export cites in its inventory and does not include. They open on the website. It is not the “Project-only” setting: 43 come from normal chats. They are uploaded and generated images, documents and an audio file"
    },
    {
      "fecha": "2026-11-13",
      "prov": "chatgpt",
      "tipo": "hallazgo",
      "texto": "Fourth gap, and of a different kind: 164 images that the conversations cite and that are not in the export, almost all uploaded by the user in “Project-only” projects. They cannot be seen on the website either: where they used to be, it says “Error”. It is not just that they will not give you the copy: what you gave them is gone"
    },
    {
      "fecha": "2026-11-14",
      "prov": "chatgpt",
      "tipo": "respuesta",
      "texto": "Reply to the fourth reply: “we are looking into it and will come back with more information shortly”. No answer on the substance"
    },
    {
      "fecha": "2026-11-22",
      "prov": "copilot",
      "tipo": "hallazgo",
      "texto": "The formal request of 9 Nov is still “Archiving…” after 13 days. Microsoft announced a 30-day period: it runs out on 9 Dec"
    }
  ],
  "pruebas": [
    {
      "id": "P3",
      "prov": "chatgpt",
      "titulo": "Comparison method by sha1 and by pixels",
      "demuestra": "That the cross-check is reproducible"
    },
    {
      "id": "P4",
      "prov": "chatgpt",
      "titulo": "Change in the wording of the help article (archive.org)",
      "demuestra": "“your other data on file with us” becomes “other relevant account data” between 26 Feb and 5 Mar 2026"
    },
    {
      "id": "P6",
      "prov": "grok",
      "titulo": "Structure of media_posts in the export",
      "demuestra": "That it only includes {id, prompt, type, date, link}"
    },
    {
      "id": "P9",
      "prov": "grok",
      "titulo": "Text of the download button at accounts.x.ai/account#data",
      "demuestra": "It promises “all the data associated with your account… everything stored across all SpaceXSI products”; the zip includes 16 of 186 media posts with the file"
    },
    {
      "id": "P12",
      "prov": "copilot",
      "titulo": "Microsoft help article on images in the exports",
      "demuestra": "That Microsoft says the images come in Base64 inside the CSV, and that to view them it recommends pasting them into the browser’s address bar or into a third-party Base64 decoder (“publicly available for free on the internet”)"
    },
    {
      "id": "P13",
      "prov": "grok",
      "titulo": "Policy of xAI’s bug bounty programme (hackerone.com/x)",
      "demuestra": "That public access by link to Imagine media is deliberate and declared"
    },
    {
      "id": "P7",
      "prov": "copilot",
      "titulo": "Count of images in the dashboard CSVs",
      "demuestra": "0 images"
    }
  ],
  "terminos": [
    {
      "prov": "chatgpt",
      "cita": "Automatically or programmatically extracting data or Output",
      "fecha": "EU Terms of Use, 16 Jan 2026",
      "articulos": "15, 20.1, 12.2, 5.2",
      "lectura": "The official export leaves out content and the only complete route is prohibited"
    },
    {
      "prov": "grok",
      "cita": "through a bot, script, or otherwise · Scraping, harvesting or reselling any Input or Output",
      "fecha": "xAI AUP (undated); ToS 27 Oct 2026",
      "articulos": "15.3, 20.1",
      "lectura": "A link to grok.com is neither a copy nor portable"
    },
    {
      "prov": "copilot",
      "cita": "Don't use tools or computer programs (like bots or scrapers) to access Copilot",
      "fecha": "Copilot terms, 18 Aug 2026",
      "articulos": "15, 20, 12.2",
      "lectura": "The export contains no images. And if it did, the documented route is impractical: double-clicking the CSV opens it in Excel, which cuts each cell to 32,767 characters (one image takes hundreds of thousands); then you have to copy the string by hand, paste it into the browser or a third-party decoder, and repeat that for every image"
    },
    {
      "prov": "grok",
      "cita": "Grok Imagine media is publicly accessible to anyone with the link, and reports of that access are ineligible",
      "fecha": "xAI bug bounty policy on HackerOne, checked on 9 Nov 2026",
      "articulos": "25",
      "lectura": "Public by design to anyone with the link"
    },
    {
      "prov": "suno",
      "cita": "by any means other than a download channel made available by Suno",
      "fecha": "Suno terms, 3 Sep 2026",
      "articulos": "20",
      "lectura": "Export pending"
    },
    {
      "prov": "flow",
      "cita": "It only prohibits automated access that bypasses robots.txt or its protections",
      "fecha": "Google terms, 30 Jul 2026",
      "articulos": "—",
      "lectura": "The most permissive of the six"
    },
    {
      "prov": "substack",
      "cita": "“Crawls,” “scrapes,” or “spiders” any page, data, or portion of Substack (through use of manual or automated means) · Copies or stores any significant portion of the content on Substack",
      "fecha": "Substack terms, “Acceptable Use Policy”, 6 Oct 2026 (substack.com/tos, checked on 11 Nov 2026)",
      "articulos": "15, 20",
      "lectura": "The same terms say “you own what you create” and call everything published a “Post”, notes and comments included. The prohibition has no exception for your own content, not even by hand, and the export does not include the notes. At the same time they warn that they may not be able to delete your content “from Substack’s records or backups”: they keep a copy and you cannot"
    }
  ],
  "sinTraducir": []
};
