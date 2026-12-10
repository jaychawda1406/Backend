/* 
  Yeh file Cohere ke chat model ko initialize karti hai, 
  ek user prompt bhejti hai, aur AI ka reply terminal mein print karti hai.
*/

// @langchain/cohere package se ChatCohere (LLM se chat karne ke liye) aur CohereEmbeddings (text ko vectors mein convert karne ke liye) import kar rahe hain
import { ChatCohere, CohereEmbeddings } from "@langchain/cohere";

// .env file ke saare environment variables (jaise COHERE_API_KEY) ko process.env mein load karne ke liye
import "dotenv/config";

import { Pinecone } from '@pinecone-database/pinecone';
import { HumanMessage, ToolMessage, AIMessage } from "@langchain/core/messages";

// User ka sawal ya prompt jo hum AI model ko bhejna chahte hain
const userInput = "Tell me about arav internship";

// Initialize Cohere Embeddings for text vectorization
const embeddings = new CohereEmbeddings({
    apiKey: process.env.COHERE_API_KEY,
    model: "embed-v5.0-fast",
})

// User ke sawal (userInput) ko numbers ke array (vector embedding) mein convert kar rahe hain taaki database mein similar chunks search kar sakein
const vector = await embeddings.embedQuery(userInput);
// console.log(vector);

/* 
  ChatCohere ka ek instance (model object) bana rahe hain:(Chat Model)
  - model: Batata hai ki Cohere ka kaunsa AI model use karna hai ("command-a-03-2025")
  - apiKey: Authentication ke liye .env file se aapki secret API key utha raha hai
*/
const model = new ChatCohere({
    model: "command-a-03-2025",
    apiKey: process.env.COHERE_API_KEY
});

//––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––

//.env file se PINECONE_API_KEY lekar Pinecone client ko initialize kar rahe hain taaki database se connect ho sakein
const pc = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

/* 
  Pinecone ke specific index ("cohort-rag") ko target/select kar rahe hain jahan vectors store hain:
  - name: Aapke Pinecone index ka naam ("cohort-rag")
  - host: Us index ka unique endpoint URL jahan search/query request bheji jayegi
*/
const index = pc.Index({
    name: "cohort-rag",
    host: "https://cohort-rag-xg6uzh1.svc.aped-4627-b74a.pinecone.io"
});

//–––––––––––––––––––-Query Pinecone index with vector––––––––––––––––––
/* 
  Pinecone index mein similarity search chala rahe hain:
  - topK: 5 ka matlab hai database se sabse zyada milte-julte (top 5) matching chunks wapas lao
  - scoreBy: User ke sawal ka vector embedding ('vector') bhej kar 'embedding' field ke saath similarity score check kar rahe hain
  - includeFields: ['content'] lagane se matched documents ka original text ('content') wapas milega
*/
const results = await index.documents.search({
    topK: 5,
    scoreBy: [
        {
            type: 'dense_vector',
            fields: ['embedding'],
            values: vector,
        }
    ],
    includeFields: ['content']
})

//––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––––

/* 
  LLM ko bhejne ke liye ek conversation history (messages array) bana rahe hain, 
  jisme user ka sawal aur Pinecone se nikle hue results dono shamil honge.
*/
const messages = [];

// User ke original sawal (userInput) ko 'HumanMessage' ke roop mein messages array mein add kar rahe hain
messages.push(new HumanMessage(userInput))

/* 
  Pinecone se aaye hue search results ko JSON string mein badal kar 'ToolMessage' ke roop mein array mein daal rahe hain:
  - JSON.stringify(results): JavaScript object ko string format mein convert karta hai taaki model use padh sake
*/
messages.push(new ToolMessage({
    content: JSON.stringify(results)
}))

// Poora messages array (user ka sawal + Pinecone results) Cohere model ko bhej kar final jawab generate kar rahe hain
const airesponse = await model.stream(messages)

for await (const chunk of airesponse){
    process.stdout.write(chunk.text)
}


