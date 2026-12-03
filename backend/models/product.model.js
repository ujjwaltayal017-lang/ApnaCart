import mongoose from "mongoose"

const productSchema = new mongoose.Schema({
    name:{
        type: String,
        required: true
    },
    image1: {
        type: String,
        required: true,
    },
    image2: {
        type: String,
        default: "",
    },
    image3: {
        type: String,
        default: "",
    },
    image4: {
        type: String,
        default: "",
    },
    description:{
        type: String,
        default: ""
    },
    price: {
        type: Number,
        required: true,
    },
    category:{
        type:String,
        required: true
    },
    subCategory:{
        type:String,
        required: true
    },
    sizes: {
        type: Array,
        required: true
    },
    date:{
        type: Number,
        default: Date.now
    },
    bestSeller: {
        type: Boolean,
        default: false
    }
},{timestamps: true})

const Product = mongoose.model("product", productSchema)

export default Product;