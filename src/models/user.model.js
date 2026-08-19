import SQL from "../config/sql.js";
import bcryptjs from "bcryptjs";



// signup
export const createUser = async (username,email, pass_word) => {
  const [row] =  await SQL.execute(
    "SELECT * FROM owners WHERE username = ?",
    [username],
  );
  if (row.length > 0) {
    return {
      status: 400,
      result: "User with this username already exists",
    };
  }
  const [emailRow] =  await SQL.execute(
    "SELECT * FROM owners WHERE email = ?",
    [email],
  );
  if (emailRow.length > 0) {
    return {
      status: 400,
      result: "User with this email already exists",
    };
  }

  const encryptedPassword = bcryptjs.hashSync(
    pass_word,
    10
  )

  const [result] = await SQL.execute(
    `INSERT INTO owners(username,email,pass_word) VALUES(?,?,?) `,
    [username,email, encryptedPassword]
  );

  if (result.affectedRows === 1) {
    return {
      status: 200,
      result: "User account created",
    };
  }
  return { status: 500, result: "Something went wrong while creating account" };

};

// login
export const getUserData = async (username,password)=>{
  const [user]=await 
SQL.execute("SELECT * FROM owners WHERE username = ?", [username])


if(user.length > 0){
  const userDbPassword = user[0].pass_word;
  const comparePass = bcryptjs.compareSync(password,userDbPassword)
if(comparePass){
  return{
    status:200,
    result:user
  }
}
return{
  status:400,
  result:"Invalid username or password"
}
}
  return { status: 404, result: "user with this username not found" };

}

// add properties

export const addProperties = async ( title,
  price,
  location,
  amenities,
  bedrooms,
  bathrooms,
  size,
  description,
  images,
owner_id )=>{

  const [ownerRow] = await SQL.execute("SELECT owner_id from owners WHERE owner_id = ?",[owner_id] )  
if(ownerRow.length===0){
  return{
    status:404,
    result:"owner not found"
  }
}


  const[result] =await SQL.execute( `INSERT INTO properties 
        (title, price, location, amenities, bedrooms, bathrooms, size, descri_ption, images,owner_id) 
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?,?)`,
      [
        title,
        price,
        location,
        JSON.stringify(amenities),
        bedrooms,
        bathrooms,
        size,
        description,
      images,
        owner_id
      ])

   

      if (result.affectedRows === 1){
  return {
      status: 200,
      result: "Property added successfully",

    };
      }

    return {
      status: 500,
      result: "Error adding property",
    };
  
}

export const getAllProperties = async()=>{
  const [properties] = await SQL.execute("SELECT * FROM properties ORDER BY createdAt DESC")
if (properties.length > 0){
  return properties
}
throw new Error("No property found")
}


export const getPropertyById = async(property_id)=>{
  const [rows] = await SQL.execute("SELECT* FROM properties WHERE property_id = ? ", [property_id])
  if(rows.length>0){
 return{
    status:200,
    result:rows[0]
  }
  }
 
  return{
    status:404,
result:"property not found"
  }
}



export const deleteProperty = async (property_id) => {
  try {
    // Run a single DELETE query
    const [result] = await SQL.execute(
      "DELETE FROM properties WHERE property_id = ?",
      [property_id]
    );

    // If no rows were affected, property wasn't found
    if (result.affectedRows === 0) {
      return {
        status: 404,
        result: "Property not found",
      };
    }

    // Successfully deleted
    return {
      status: 200,
      result: "Property deleted successfully",
    };
  } catch (err) {
    console.error("Error deleting property:", err);
    return {
      status: 500,
      result: "Error deleting property",
    };
  }
};


