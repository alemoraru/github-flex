# GitHub Stats Badges

Dynamic, customizable GitHub stats badges for your profile README. Built with TypeScript and deployed on Vercel.

## Features

- 📊 **Stats Badge** - Display your GitHub statistics (stars, commits, PRs, issues)
- 🎨 **Language Stats** - Show your most used programming languages
- 📦 **Repository Card** - Showcase individual repository stats
- 🌈 **Multiple Themes** - Choose from 6 beautiful themes
- ⚡ **Fast & Cached** - Optimized with 4-hour caching
- 🔧 **Customizable** - Use URL parameters to customize appearance

## Usage

### Stats Badge

Add to your GitHub profile README:

```markdown
![GitHub Stats](https://your-app.vercel.app/api/stats?username=YOUR_USERNAME)
```

#### Parameters

- `username` (required) - Your GitHub username
- `theme` - Theme name (default: `default`)
    - Options: `default`, `dark`, `radical`, `merko`, `gruvbox`, `tokyonight`
- `hide_border` - Hide the card border (default: `false`)
- `hide_title` - Hide the title (default: `false`)

#### Examples

```markdown
<!-- Dark theme -->
![GitHub Stats](https://your-app.vercel.app/api/stats?username=YOUR_USERNAME&theme=dark)

<!-- Tokyo Night theme, no border -->
![GitHub Stats](https://your-app.vercel.app/api/stats?username=YOUR_USERNAME&theme=tokyonight&hide_border=true)
```

### Language Stats Badge

```markdown
![Top Languages](https://your-app.vercel.app/api/languages?username=YOUR_USERNAME)
```

#### Parameters

- `username` (required) - Your GitHub username
- `theme` - Theme name (default: `default`)
- `langs_count` - Number of languages to show (default: `5`)
- `hide_border` - Hide the card border (default: `false`)
- `hide_title` - Hide the title (default: `false`)

#### Examples

```markdown
<!-- Show top 8 languages with gruvbox theme -->
![Top Languages](https://your-app.vercel.app/api/languages?username=YOUR_USERNAME&theme=gruvbox&langs_count=8)
```

### Repository Card

```markdown
![Repo Card](https://your-app.vercel.app/api/repo?username=YOUR_USERNAME&repo=REPO_NAME)
```

#### Parameters

- `username` (required) - Repository owner username
- `repo` (required) - Repository name
- `theme` - Theme name (default: `default`)
- `hide_border` - Hide the card border (default: `false`)

#### Examples

```markdown
<!-- Show a specific repo with dark theme -->
![Repo Card](https://your-app.vercel.app/api/repo?username=YOUR_USERNAME&repo=your-awesome-project&theme=dark)
```

## Deployment

### Deploy to Vercel

1. Fork this repository
2. Create a [Vercel account](https://vercel.com)
3. Import your forked repository
4. (Optional) Add a `GITHUB_TOKEN` environment variable for higher rate limits:
    - Go to [GitHub Settings > Developer settings > Personal access tokens](https://github.com/settings/tokens)
    - Generate a new token (no scopes needed for public data)
    - Add it to Vercel as `GITHUB_TOKEN` environment variable

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Visit http://localhost:3000/api/stats?username=YOUR_USERNAME
```

## Available Themes

- **default** - Clean white theme
- **dark** - Dark mode friendly
- **radical** - Pink and cyan
- **merko** - Green terminal vibes
- **gruvbox** - Retro warm colors
- **tokyonight** - Cyberpunk aesthetics

## How It Works

This project uses Vercel serverless functions to:

1. Fetch data from the GitHub API
2. Calculate statistics and aggregate data
3. Generate SVG images dynamically
4. Return cacheable images that can be embedded in markdown

## Rate Limits

GitHub API has rate limits:
- **Without token**: 60 requests/hour
- **With token**: 5,000 requests/hour

For production use, it's recommended to add a `GITHUB_TOKEN` environment variable.

## Contributing

Contributions are welcome! Feel free to:

- Add new badge types
- Create new themes
- Improve statistics calculation
- Fix bugs

## License

MIT

## Inspiration

Inspired by [github-readme-stats](https://github.com/anuraghazra/github-readme-stats)
