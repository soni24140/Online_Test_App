import 'dotenv/config'; import dns from 'node:dns'; import mongoose from 'mongoose'; import Question from '../src/models/Question.js';
// Match the API server's DNS fallback so Atlas SRV records resolve on systems
// whose configured DNS resolver refuses SRV queries.
dns.setServers(['8.8.8.8', '8.8.4.4']);
const questions = [
{question:'Which index gives direct access to an element in an array?',options:['Any valid index','Only the first index','Only the last index','No index'],correctAnswer:0,subject:'DSA'},
{question:'In a singly linked list, what does each node typically store besides its value?',options:['A pointer to the next node','A sorted copy of the list','The full list length','A pointer to every node'],correctAnswer:0,subject:'DSA'},
{question:'Which principle does a stack follow?',options:['First In, First Out','Last In, First Out','Random access','Priority order'],correctAnswer:1,subject:'DSA'},
{question:'Which operation is commonly associated with a queue?',options:['Push and pop','Enqueue and dequeue','Insert and pivot','Hash and probe'],correctAnswer:1,subject:'DSA'},
{question:'What must be true of a collection to use standard binary search?',options:['It is sorted','It contains unique values','It is stored in a linked list','Its length is a power of two'],correctAnswer:0,subject:'DSA'},
{question:'What is the average time complexity of merge sort?',options:['O(1)','O(log n)','O(n log n)','O(n²)'],correctAnswer:2,subject:'DSA'},
{question:'In a binary search tree, values in the left subtree are generally…',options:['Greater than the node','Less than the node','Always equal to the node','Stored in insertion order'],correctAnswer:1,subject:'DSA'},
{question:'Which data structure is commonly used to represent a graph?',options:['Adjacency list','Call stack only','Hash function','Heap array only'],correctAnswer:0,subject:'DSA'},
{question:'Breadth-first search typically uses which structure to track the frontier?',options:['Queue','Stack','Binary search tree','Hash function'],correctAnswer:0,subject:'DSA'},
{question:'What does O(n) describe as input size grows?',options:['Constant work','Logarithmic work','Linear work','Quadratic work'],correctAnswer:2,subject:'DSA'}
];
const additionalQuestions = [
{question:'Which keyword declares a block-scoped variable that can be reassigned?',options:['const','let','static','define'],correctAnswer:1,subject:'JavaScript'},
{question:'Which array method creates a new array by transforming each item?',options:['filter','forEach','map','find'],correctAnswer:2,subject:'JavaScript'},
{question:'What does JSON.parse() do?',options:['Converts JSON text into a JavaScript value','Converts a value into JSON text','Sends an HTTP request','Checks whether a value is an array'],correctAnswer:0,subject:'JavaScript'},
{question:'Which value represents an intentional absence of an object value?',options:['0','false','null','NaN'],correctAnswer:2,subject:'JavaScript'},
{question:'Which operator compares both value and type?',options:['=','=>','==','==='],correctAnswer:3,subject:'JavaScript'},
{question:'What does a Promise represent?',options:['A value that may be available later','A synchronous loop','A browser element','A number formatter'],correctAnswer:0,subject:'JavaScript'},
{question:'Which syntax creates an arrow function?',options:['function => ()','() => {}','{} -> ()','=> function()'],correctAnswer:1,subject:'JavaScript'},
{question:'Which method adds an item to the end of an array?',options:['pop','shift','push','unshift'],correctAnswer:2,subject:'JavaScript'},
{question:'What does typeof [] return in JavaScript?',options:['array','object','list','undefined'],correctAnswer:1,subject:'JavaScript'},
{question:'Which statement exits the current loop immediately?',options:['stop','return','break','continue'],correctAnswer:2,subject:'JavaScript'},
{question:'Which planet is known as the Red Planet?',options:['Venus','Mars','Jupiter','Mercury'],correctAnswer:1,subject:'General Knowledge'},
{question:'What is the largest ocean on Earth?',options:['Atlantic Ocean','Indian Ocean','Arctic Ocean','Pacific Ocean'],correctAnswer:3,subject:'General Knowledge'},
{question:'How many sides does a hexagon have?',options:['Five','Six','Seven','Eight'],correctAnswer:1,subject:'General Knowledge'},
{question:'Which gas do plants absorb from the atmosphere?',options:['Oxygen','Nitrogen','Carbon dioxide','Hydrogen'],correctAnswer:2,subject:'General Knowledge'},
{question:'What is the capital city of Japan?',options:['Seoul','Beijing','Tokyo','Bangkok'],correctAnswer:2,subject:'General Knowledge'},
{question:'Which is the largest mammal?',options:['African elephant','Blue whale','Giraffe','Hippopotamus'],correctAnswer:1,subject:'General Knowledge'},
{question:'At what temperature does water freeze on the Celsius scale?',options:['0 degrees','10 degrees','32 degrees','100 degrees'],correctAnswer:0,subject:'General Knowledge'},
{question:'Which instrument is used to measure temperature?',options:['Barometer','Thermometer','Anemometer','Compass'],correctAnswer:1,subject:'General Knowledge'},
{question:'How many continents are commonly recognized on Earth?',options:['Five','Six','Seven','Eight'],correctAnswer:2,subject:'General Knowledge'},
{question:'Which is the closest star to Earth?',options:['Sirius','The Sun','Polaris','Proxima Centauri'],correctAnswer:1,subject:'General Knowledge'}
];
questions.push(...additionalQuestions);
if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is required');
await mongoose.connect(process.env.MONGODB_URI);
for (const q of questions) await Question.updateOne({ question: q.question, subject: q.subject }, { $setOnInsert: q }, { upsert: true });
console.log(`Seeded starter questions for DSA, JavaScript, and General Knowledge (existing matching questions kept).`); await mongoose.disconnect();
