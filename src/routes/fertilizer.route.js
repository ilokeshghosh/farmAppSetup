import { Router } from "express";
import {addFertilizerProductMaster, addFertilizerProductTransaction, addFertilizerVendor} from "../controllers/fertilizer.controller.js";
const fertilizerRouter = Router();



fertilizerRouter.route('/vendor').post(addFertilizerVendor);

fertilizerRouter.route('/productMaster/:fert_vendor_id').post(addFertilizerProductMaster);

fertilizerRouter.route('/productTransaction/:fert_vendor_id/:fert_product_id').post(addFertilizerProductTransaction);

export default fertilizerRouter;