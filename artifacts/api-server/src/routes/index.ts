import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import marketRouter from "./market";
import coinsRouter from "./coins";
import portfolioRouter from "./portfolio";
import watchlistRouter from "./watchlist";
import insightsRouter from "./insights";
import newsRouter from "./news";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use("/market", marketRouter);
router.use("/coins", coinsRouter);
router.use("/portfolio", portfolioRouter);
router.use("/watchlist", watchlistRouter);
router.use("/insights", insightsRouter);
router.use("/news", newsRouter);

export default router;
