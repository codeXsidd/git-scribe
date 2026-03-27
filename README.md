# git-scribe

A tiny, extremely shareable CLI tool that reads your `git diff` and auto-generates the perfect commit message using the Claude API. Solves a daily pain point for every developer by turning stage changes into conventional commits instantly.

## 🌟 Features
- **Auto-generates conventional commits** using Claude 3 Haiku.
- **Git Hook Integration:** Automatically write commit messages for you on `git commit`.
- **Tiny & Fast:** Minimal dependencies, incredibly fast response times.
- **Node.js Native:** Easily installable via `npm`.

## 🚀 Installation

You can install `git-scribe` globally using `npm`:
```bash
npm install -g git-scribe
```
*(Or if you are working from the source, run `npm link` in this directory)*

## 🛠️ Setup

Before using the tool, you need to configure your Anthropic (Claude) API Key.

```bash
git-scribe config set <YOUR_CLAUDE_API_KEY>
```
*Your key is securely stored in `~/.git-scribe-config.json` locally.*

## 💻 Usage

### Generate manually
Stage your files and let the CLI generate the message for you:
```bash
git add .
git-scribe generate
```

### Git Hook Integration
Tired of typing `git-scribe generate`? Install the git hook! 

Navigate to your local git repository and run:
```bash
git-scribe hook install
```
Now, whenever you run `git commit` without a message, `git-scribe` will automatically intercept the flow, read your staged changes, and write the perfect message for you!

To remove the hook at any time:
```bash
git-scribe hook uninstall
```

## 🤝 Contributing
Contributions, issues, and feature requests are welcome! Feel free to check the issues page.
1. Fork the project.
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`).
3. Commit your changes (`git commit -m 'feat: Add some AmazingFeature'`).
4. Push to the Branch (`git push origin feature/AmazingFeature`).
5. Open a Pull Request.

## 📝 License
This project is open-source and licensed under the MIT License.
