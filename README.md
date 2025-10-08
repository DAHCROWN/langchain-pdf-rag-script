# langchain-rag

A tiny demo repository that shows how to load PDF documents, split them into chunks, create embeddings with Google Vertex AI, and run a simple similarity search using an in-memory vector store via LangChain libraries.

This project is a learning / experimental repo and contains small example functions in `src/app.js` that:

- load PDFs from `documents/` using `@langchain/community`'s `PDFLoader`
- split documents into chunks using `@langchain/textsplitters`
- create embeddings with `@langchain/google-vertexai` (Vertex AI)
- store vectors in a `MemoryVectorStore` and run a similarity search

Files of interest

- `src/app.js` — example scripts (pdf loader, text splitter, embeddings + search). The file currently runs `textSplitterWithEmbeddings()` by default.
- `documents/hey.pdf` and `documents/resume.pdf` — sample PDFs used by the examples.
- `package.json` — project dependencies (pnpm is the declared package manager).

Prerequisites

- Node.js 18+ (or newer) with ESM support. `package.json` has "type": "module" so imports use ES modules.
- pnpm (recommended) or npm/yarn will also work.
- A Google Vertex AI API key and proper Vertex AI access for embeddings (the example uses `text-embedding-004`).

Install

Open a terminal in the project root and run:

```bash
# install dependencies (preferred with pnpm as this repo uses pnpm in package.json)
pnpm install

# OR with npm
npm install
```

Environment / Vertex AI key

The example in `src/app.js` constructs a `VertexAIEmbeddings` object with an `apiKey` field. The code currently passes an empty string in the repository; to run the example you should provide your Vertex AI API key.

Two common approaches:

1. Quick (edit the file):

- Replace the empty string in `new VertexAIEmbeddings({ apiKey: "" , model: "text-embedding-004" })` with your key (not recommended for long-term/committed code).

2. Recommended (use environment variables):

- Create a `.env` file in the project root with the key:

```bash
# .env
GOOGLE_API_KEY=your_vertex_ai_api_key_here
```

- The project already depends on `dotenv`. Modify the top of `src/app.js` to load environment variables (or add this yourself):

```js
import "dotenv/config";
// ... later when creating embeddings
const embeddings = new VertexAIEmbeddings({
	apiKey: process.env.GOOGLE_API_KEY,
	model: "text-embedding-004",
});
```

Usage

Run the example script (after installing dependencies and setting your API key):

```bash
# from project root
node src/app.js
```

What to expect

- The script logs document counts and previews when loading PDFs.
- When running the embeddings + search example, it will print the top similarity result page content (cleaned via a small `cleanText` helper in the script).

Troubleshooting

- If you get import/ESM errors, ensure you run with a Node version that supports ES modules and that `package.json` contains `"type": "module"` (this repo already sets it).
- If you see authentication/permission errors from Vertex AI, check that your API key is valid and that the service account or project has access to the Vertex AI embeddings model.
- If you prefer not to use Vertex AI, you can swap the embeddings provider to a local or alternative provider supported by LangChain.

Next steps / Improvements

- Add a `start` script to `package.json` for convenience (e.g. `"start": "node src/app.js"`).
- Add CLI flags or a small UI to choose which example to run (loader / splitter / embeddings).
- Persist the vector store to disk (or use a managed vector DB) instead of `MemoryVectorStore` for larger datasets.

License

- See `package.json` (this repo currently declares the ISC license).

Contact

- Author: dahcrown (as set in `package.json`).

---

If you'd like, I can also add a `start` script to `package.json` and update `src/app.js` to read the API key from `process.env` automatically — tell me if you want those changes and I'll apply them.
