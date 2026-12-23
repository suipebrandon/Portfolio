# Brandon Stack portfolio

A Next.js site with five pages: home, projects, the heart disease case study, resources and the AI Engineer Roadmap.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # finished site in out/
```

## Change the content

| What | Where |
| --- | --- |
| Contact details and links | `src/data/site.ts` |
| Projects | `src/data/projects.ts` |
| Education, community, journey, tools | `src/data/profile.ts` |
| Free resources and roadmap stages | `src/data/resources.ts` |
| CV | replace `public/files/Suipe_Brandon_Vernyuy_CV.pdf` |
| Colours for both themes | top of `src/app/globals.css` |

To switch on a download, put the file in `public/files/` and set its `file` path in `src/data/resources.ts`. The button says "Coming soon" until then.

## Good to know

- The contact form has no server. It opens WhatsApp, or the visitor's email app, with the message filled in.
- On Vercel the site address is picked up by itself. Elsewhere, set `NEXT_PUBLIC_SITE_URL` before building so link previews work.
