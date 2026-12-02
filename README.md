# leo-na.com

Personal portfolio of Leo Na, live at [www.leo-na.com](https://www.leo-na.com).

Built with Next.js (App Router), React and Tailwind CSS, and deployed on Vercel.

## Pages

| Route               | Content                                       |
| ------------------- | --------------------------------------------- |
| `/`                 | About me                                      |
| `/resume`           | Work experience, skills and education         |
| `/projects/ai`      | AI and robotics projects                      |
| `/projects/full`    | Full-stack projects                           |
| `/projects/manager` | Product management projects                   |
| `/ledger`           | Proxied to a separate app (`next.config.mjs`) |

## Development

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command              | What it does                 |
| -------------------- | ---------------------------- |
| `npm run build`      | Production build             |
| `npm run start`      | Serve the production build   |
| `npm run lint`       | ESLint                       |
| `npm run format`     | Prettier check on `app/`     |
| `npm run format:fix` | Prettier write on `app/`     |

## Notes

- Dark mode is the `dark` class on `<html>`. An inline script in `app/layout.js` applies the saved or system
  preference before first paint, and `app/_component/DarkMode.jsx` toggles and saves it.
- The link preview image is generated at build time by `app/opengraph-image.js`.
