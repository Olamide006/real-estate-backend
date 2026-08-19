import SQL from "../config/sql.js";
import {createUser, getUserData,addProperties, getAllProperties,deleteProperty,getPropertyById} from "../models/user.model.js"

// export const registerUser = async(req,res)=>{
//     const {username,email,password} = req.body

// const result = await createUser(username,email,password)


// if(result.status === 400){
// return res.status(400).json({
//     success:false,
//     message:"result"
// })
// }

// return res.status(200).json({
//     success:true,
//     message:"result"
// })

// }

export const registerUser = async (req, res) => {
    const { username, email, password } = req.body;

    const {status,result} = await createUser(username, email, password);
if(status === 200){
res.status(status).json({success:true,
  message:result
})
return
}
     res.status(status).json({success: false, message: result})
   
  }


export const getUser = async(req,res)=>{
    const{username,password} = req.body

    const{status,result} = await getUserData(username,password)
    if(status===200){
        res.status(status).json({
            success:true,
            message:result[0]
        })
    }else{
        res.status(status).json({
            success:false,
            message:result
        })
    }
}


export const addProperty = async(req,res) => {
   const {
    title,
    price,
    location,
    amenities,
    bedrooms,
    bathrooms,
    size,
    description,
    owner_id,
  } = req.body

    const images = req.files ? req.files.map((file) => `/uploads/${file.filename}`) : [];

    if (!title || !price || !location) {
    return res
      .status(400)
      .json({ success: false, message: "Title, price, and location are required" })
  }
   if (price <= 0) {
        return res.status(400).json({
          success: false,
          message: "Price must be greater than 0"
        })
      }

 const { status, result} = await addProperties(
    title,
    price,
    location,
    amenities,
    bedrooms,
    bathrooms,
    size,
    description,
    images,
    owner_id
  )
 if (status === 200) {
    return res.status(200).json({
      success: true,
      message: result,
    })
  }
  return res.status(status).json({ success: false, message: result })

}

export const getProperties = async (req, res) => {
  try {
    const response = await getAllProperties();
        console.log("properties here" , response);
    res.status(200).json(response);

  } catch (err) {
    res.status(500).json({ message: "Error fetching properties" });
  }
};

export const getProperty = async (req, res) => {
  try {
    const { property_id } = req.params;
    const response = await getPropertyById(property_id);
    res.status(response.status).json(response.result);
  } catch (err) {
    res.status(500).json({ message: "Error fetching property" });
  }
};
  
  export const deletePropertyController = async (req, res) => {
  const { status, result } = await deleteProperty(req.params.property_id);

  if (status === 200) {
    res.status(status).json({ success: true, message: result });
    return;
  }

  res.status(status).json({ success: false, message: result });
};


