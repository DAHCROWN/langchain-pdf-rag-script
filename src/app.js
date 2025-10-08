// import { Document } from "@langchain/core/documents";
// import { text } from "stream/consumers";
import { PDFLoader } from "@langchain/community/document_loaders/fs/pdf";
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";
import { VertexAIEmbeddings } from "@langchain/google-vertexai";
import { MemoryVectorStore } from "langchain/vectorstores/memory";

async function pdfLoaderBasic() {
	const loader = new PDFLoader("./documents/hey.pdf");
	const docs = await loader.load();
	console.log(docs.length);
	console.log(docs[0].pageContent.slice(0, 200));
	console.log(docs[0].metadata);
}

async function textSplitter() {
	const loader = new PDFLoader("./documents/resume.pdf");
	const docs = await loader.load();
	const textSplitter = new RecursiveCharacterTextSplitter({
		chunkSize: 1000,
		chunkOverlap: 200,
	});

	const allSplits = await textSplitter.splitDocuments(docs);
	console.log("Splitter: ", allSplits);
}

async function textSplitterWithEmbeddings() {
	const loader = new PDFLoader("./documents/resume.pdf");
	const docs = await loader.load();
	const textSplitter = new RecursiveCharacterTextSplitter({
		chunkSize: 1000,
		chunkOverlap: 200,
	});

	const allSplits = await textSplitter.splitDocuments(docs);
	// console.log("Splitter: ", allSplits);
	const embeddings = new VertexAIEmbeddings({
		apiKey: "",
		model: "text-embedding-004",
	});
	const vectorStore = new MemoryVectorStore(embeddings);
	await vectorStore.addDocuments(allSplits);

	// const vector1 = await embeddings.embedQuery(allSplits[0].pageContent);
	// const vector2 = await embeddings.embedQuery(allSplits[1].pageContent);

	// console.assert(vector1.length === vector2.length);
	// console.log(`Generated vectors of length ${vector1.length}\n`);
	// console.log(vector1.slice(0, 10));

	const results1 = await vectorStore.similaritySearch(
		"What frameworks can I use?"
	);

	console.log(cleanText(results1[0].pageContent));
}

async function cleanText(s) {
	// I noticed the text was coming out as PROJECTs and letters were joined together
	const cleaned = s
		.replace(/([a-z])([A-Z])/g, "$1 $2") // break camel-style
		.replace(/([.,;:!?])([^\s])/g, "$1 $2") // punctuation spacing
		.replace(/\s+/g, " ") // collapse multiple spaces
		.trim();

	return cleaned;
}

//* RUN >>>>
// pdfLoaderBasic();
// textSplitter();
textSplitterWithEmbeddings();
