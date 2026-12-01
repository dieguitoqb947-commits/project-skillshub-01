import { Router } from "express";
import { getOffers, createOffer, deleteOffer } from "../controllers/offers.js";
import { auth } from "../middleware/auth.js";
import { validate } from "../validations/schemas.js";
import { createOfferSchema } from "../validations/schemas.js";

const offersRouter = Router();

offersRouter.get("/", auth, getOffers);
offersRouter.post("/", auth, validate(createOfferSchema), createOffer);
offersRouter.delete("/:id", auth, deleteOffer);

export default offersRouter;