import mongoose from "mongoose";

const userSchma = new mongoose.Schema({ // this is a Schma for a User document into the collection
        name : {
                type : String,
                require : true,
                minlength : 3,
                trim : true
        },
        password : {
                type: String,
                required: true,
                minlength: 6
        }},
        {
                timestamps: true
        }
);

const Users = mongoose.model("Users",userSchma);

export default Users;