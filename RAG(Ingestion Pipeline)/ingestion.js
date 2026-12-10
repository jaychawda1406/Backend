import { PDFParse } from "pdf-parse"; //Yeh line 'pdf-parse' library se 'PDFParse' class ko import karti hai
import fs from "fs/promises"
// Text ko numbers (embeddings/vectors) mein convert karne ke liye Cohere model import kar raha hai
import { CohereEmbeddings } from "@langchain/cohere";

// Bade document ke text ko chhote-chhote chunks mein todne ke liye splitter import kar raha hai
import { RecursiveCharacterTextSplitter } from "@langchain/textsplitters";

// .env file se COHERE_API_KEY jaise secret variables ko code mein load karne ke liye
import "dotenv/config";
import { Pinecone } from '@pinecone-database/pinecone';

/*
  Yeh code current directory se 'story.pdf' file ko asynchronously read karta hai
  aur uske data ko PDFParse class mein pass karke ek naya 'parser' instance 
  banata hai, taaki aage is PDF ka text ya content extract kiya ja sake.
*/
const parser = new PDFParse({
	data: await fs.readFile("./story.pdf")
})

const text = (await parser.getText({ pageJoiner: "" })).text; //Extract all the text in the PDF File



const textSplitter = new RecursiveCharacterTextSplitter({ //Split text into chunks
	chunkSize: 500,
	chunkOverlap: 100
});


//Initiate Embedding Model 
const embeddings = new CohereEmbeddings({
	apiKey: process.env.COHERE_API_KEY,
	model: "embed-v5.0-fast"
})
//Convert chunks to vectors
const vector = await embeddings.embedDocuments(chunks)

//Initialize Pinecone Client
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });
const index = pc.index("cohort-rag");
await index.upsert({
	documents: vectors.map((vector, index) => {
		return {
			_id: `chunk-${index}`,
			embeddings: vector,
			content: chunks[index]
		}
	})
})
