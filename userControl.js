// const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt')

const Student = require('./userSchema')

// http://localhost:5500/student?page=2&limit=2
const getStudent = async (req,res)=>
{
    try 
    {
        const page = req.query.page || 1;
        const limit = req.query.limit || 2;
        
        // const student = await Student.find({}).select("firstName lastName email age gender courses");

        // selects eveything except the password
        // const student =  await Student.find()
        // .select('-password -__v');

        // condition
        // columns to select
        const student = await Student.find( {},
            {
                firstName:1 , lastName:1, email:1,age:1, gender:1 ,courses:1, // _id:0 
            }
        )
            .sort({createdAt:-1})
            .skip((page - 1) * limit)
            .limit(limit)
            // .lean()

        // count total documents
        const total = await Student.countDocuments();
        
        return res.status(200).json({
            message:"Users fetched successfully!",
            student:student,
            ok:true,
            page,
            limit,
            totalDocuments:total,
            totalPages:Math.ceil(total / limit)
        })

    } 
    catch (error) 
    {
        console.log(error);
        
        return res.status(500).json(
            {
                message:"Error in fecthing users" , 
                error:error,
                ok:false
            })
    }
}

const postStudent = async (req,res)=>{
    try 
    {
        const { firstName, lastName, email, password, age, gender, courses } = req.body;

        // Validate required fields
        if (!firstName || !lastName || !email || !password) 
        {
            return res.status(400).json({
                message: "Missing required fields",
                ok: false
            });
        }
        
        const saltRounds = 10;
        const hashedPassword = await bcrypt.hash(password, saltRounds);

        const student = new Student({
            firstName,
            lastName,
            email,
            password: hashedPassword,
            age,
            gender,
            courses: courses || []
        });

        await student.save();

        // Exclude password in response
        const { password: pwd, ...studentData } = student._doc;
        
        return res.status(201).json({
            message:"User added successfully!",
            student:studentData,
            ok:true
        })
    } 
    catch (error) 
    {
        console.log(error);
        
        return res.status(500).json(
            {
                message:"Error in adding user" , 
                error:error,
                ok:false
            }
        )
    }
}

const update = async (req,res)=>
{
    try 
    {
        const id = req.params.id

        const body = req.body

        // console.log(id);
        // console.log(body);

        const student = await Student.findByIdAndUpdate(id,
            {
                $set:body
            },

            { new:true , runValidators:true }
        )
        
        return res.status(200).json(
            {
                message:"Student updated successfully!",
                id,
                student
            }
        )
        
    } 
    catch (error) 
    {
        return res.status(500).json({
            message:"Error in updating user"
        })
    }
}

const remove = async (req,res)=>
{
    try 
    {
        const id = req.params.id
        console.log(id);

        const student = await Student.findByIdAndDelete( id )

        return res.status(200).json(
            {
                message:"Student deleted successfully!",
                id,
                student,
                ok:true
            }
        )       
    } 
    catch (error) 
    {
        return res.status(500).json({
            message:"Error in deleting user",
            error,
            ok:false
        })
    }
}

module.exports = {
    getStudent,
    postStudent,
    update,
    remove
}