import { Mongoose } from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!;

if(!MONGODB_URI){
    throw new Error("MONGODB_URI is not defined in Env variable");


}

let cached = global.mongoose
if(!cached){
    cached = global.mongoose = {
        conn: null,
        promise: null,
    }
}

export async function connectToDB(){
    if(cached.conn){
        return cached.conn;
    }
    if(!cached.promise){

        const opt = {
            bufferCommands: false,
            maxPoolsize: 10,
        }
        
         Mongoose.connect(MONGODB_URI, opt)
         .then((mongoose)=> mongoose.connection)
            
        
    }
    try{
        cached.conn = await cached.promise;
    }
    catch(err){
        cached.promise = null;
        throw err;

    }
    return cached.conn;
}