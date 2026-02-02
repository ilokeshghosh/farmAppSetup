
import { ApiResponse } from "../utils/apiResponse.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";



// Common Syntax:
// throw new ApiError(400, 'Error Message');
// return res.status(200).json(new ApiResponse(200, data, 'message'));

const addFertilizerVendor = asyncHandler(async (req, res) => {

    // 1. get data from req body and validate it
    // 2. check wether vendor with given aadhar card exists or not (if exists throw ApiError)
    // 3. create a entry in 'PS Master Table' 
    // 4. create a entry in 'FertilizerVendorMaster' with reference 'ps_id' from 'PS Master Table'
    // 5. return ApiResponse and ApiError Gracefully 


});


const addFertilizerProductMaster = asyncHandler(async (req, res) => {
    
    // 1. get data from req body and validate it
    // 2. get 'fert_vendor_id' from req.param check wether 'fert_vendor_id' is valid or not from 'FertilizerVendorMaster' table, throw ApiError gracefully
    // 3. create a entry in 'Fertilizer Product Master' table
    // 4. return ApiResponse and ApiError Gracefully



});


const addFertilizerProductTransaction = asyncHandler(async (req, res) => {

    /*
        1. get data from req body and validate it
        2. get 'fert_vendor_id' and 'fert_product_id' from req.param and check wether it is valid or not from 'FertilizerVendorMaster' table, throw ApiError gracefully
        3. create a entry in 'Fertilizer Vendor Transaction' table
        4. return ApiResponse and ApiError Gracefully
    */

});



export {addFertilizerProductMaster,addFertilizerProductTransaction,addFertilizerVendor};
