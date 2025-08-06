const postModel = require("../models/post.model")
const generateCaption = require("../services/ai.service")
const { v4 : uuidv4} = require("uuid")
const uploadFile = require("../services/storage.service")

async function createPost(req,res){

  try{
    const file = req.file

    const base64Image = Buffer.from(file.buffer).toString('base64');

    let caption = "";
    let result = null;

     try{
        caption = await generateCaption(base64Image)
     }catch (err) {
      console.error("Caption error:", err);
      return res.status(401).json({ error: "generating caption failed", message: err.message });
     }
      try{
         result = await uploadFile(base64Image,`${uuidv4()}`)
      }catch (err) {
          console.error("Upload error:", err);
         return res.status(401).json({ error: "Image upload failed", message: err.message });
      }
      
    

    const post = await postModel.create({
      Caption : caption,
      image: result.url,
      user: req.user._id
      
    })

    res.status(201).json({
      message:"Post created successfully ",
      post
    })

  }catch (error) {
    console.error("Internal error in createPost:", error);
    res.status(500).json({
      error: "Internal Server Error",
      message: error.message || "Unknown error occurred"
    });
  }
    

}

module.exports = {
  createPost
}