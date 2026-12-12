const AppError = require("../utils/AppError");
const Products = require("../models/Product");
const {validateProduct} = require("../validations/productValidation");
const { dataUri } = require("../utils/multer");
const { uploader } = require("../utils/cloudinary");

const createNewProduct = async(req, res, next) => {
    try {
        
        if(!req.file){
            throw new AppError("Please upload product image")
        };

        const fileData = dataUri(req).content;
        const result = await uploader.upload(fileData, {
            folder: "octoberbackend/product_image"
        });

        const userId = req.user._id;

        const validation = validateProduct(req.body);

        if(validation.error){
            throw new AppError(validation.error.message, 404);
            
        };


        const {title, description, price} = req.body;

        const newProduct = await Products.create({
            title,
            description,
            price,
            user: userId,
            product_image: result.secure_url
        });

        if(!newProduct){
            throw new AppError("An error occured while creating product", 400);
            
        };

        res.status(201).json({
            message: "product created successfully",
            data: {
                product: newProduct
            }
        })


    } catch (error) {
        next(error)
    }
};

//getAllproducts

const getAllProducts = async(req, res, next)=>{
    try {
        const products = await Products.find().populate("user");

        res.status(200).json({
            message: "All products fetched successfully",
            result: products.length,
            data:{
                products
            }
        })

    } catch (error) {
        next(error)
    }
};

//getproductdetails

const getProductDetails = async(req, res, next)=>{
    try {

        const {id} = req.params;

        const product = await Products.findById(id);

        if(!product){
            throw new AppError("Product with specified id not found", 404)
        };

        res.status(200).json({
            message: "Product retrieved succesfully",
            data: {
                product
            }
        })
        
    } catch (error) {
        next(error)
    }
};

//update product details

const updateProductDetails = async(req, res, next)=>{
    try {
        const { id } = req.params;

        const updateDetails = req.body;

        console.log(updateDetails);
        

        if(!id){
            throw new AppError("Please provide id", 400)
        };

        const updatedProduct = await Products.findByIdAndUpdate(id, updateDetails, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({
            status: "success",
            message: "Product updated succesfully",
            data: {
                product: updatedProduct,
            }
        })
    } catch (error) {
        next(error)
    }
};

//delete product
const deleteProduct = async(req, res, next)=>{
    try {
        const { id } = req.params;

        
        if(!id){
            throw new AppError("Please provide id", 400)
        };
    
        await Products.findByIdAndDelete(id);
        
        res.status(204).json({
            status: "success",
            message: "Product deleted succesfully",
            data: null
        })
        
    } catch (error) {
        next(error)
    }
}

module.exports = {
    createNewProduct,
    getAllProducts,
    getProductDetails,
    updateProductDetails,
    deleteProduct
}
