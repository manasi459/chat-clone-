import express from "express";
import Thread from "../models/Thread.js";
const router = express.Router();

import crypto from "crypto";

router.post("/test", async (req, res) => {
  try{
    const thread = new Thread({
       threadId: crypto.randomUUID(),
       title: "Testing New Thread"
    });
    const response = await thread.save()
    res.send(response);
  }catch(err){
    console.log(err);
    res.status(500).json({error: "Failed to save in DB: " + err.message});
     
    }
  }
);

export default router;