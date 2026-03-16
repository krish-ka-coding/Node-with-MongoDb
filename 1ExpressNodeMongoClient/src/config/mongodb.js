import { ObjectId } from "mongodb";
import { MongoClient } from "mongodb";
const url = "mongodb+srv://krishkrsah:AZws7IX9DB2oqCZ7@cluster0.xjgshti.mongodb.net/?appName=Cluster0";
const database = "school";
const client = new MongoClient(url);

client.connect().then(() => {
    console.log("(: ^__^ *__* MongoDB connected successfully *__* ^__^ :)");
}).catch((err) => {
    console.log(err);
});

const db = client.db(database);
export default db;