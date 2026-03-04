import WeaveImport from "@weave-protocol/express";
const Weave = WeaveImport.default ?? WeaveImport;
import jwtImport from "@weave-protocol/jsonwebtoken";
import * as Mongoose from "mongoose";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import helmet from "helmet";

const jwt = jwtImport.default ?? jwtImport;

const dbConnection = Mongoose.createConnection(
  "mongodb://127.0.0.1:27017/weave-protocol",
);
const App = new Weave({
  dbConnection,
  port: process.env.PORT ? Number(process.env.PORT) : 3220,
});

const limiter = rateLimit({
  windowMs: 10 * 1000,
  max: 50,
});

App.use(function (_: any, res: any, next: any) {
  res.removeHeader("X-Powered-By");
  next();
});

App.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    optionsSuccessStatus: 204,
  }),
);

App.use(limiter);
App.use(helmet());

App.endpoint("/", "GET").send({ code: 200, message: "Connection successful!" });

App.endpoint("/send", "POST").send({
  code: 200,
  data: {
    id: "89434-59305-5893-5783",
    sender: "48945-5940-29045-54930",
    recipient: "5893-5894-5893-5893",
    sent: new Date(),
  },
});

App.endpoint("/login", "POST")
  .mapBody(["username"])
  .useBody((body, instance) => {
    const map: Record<string, string> = {
      tulburg: "89434-59305-5893-5783",
      adam: "4893-58934-5893-4344",
    };
    instance.header = instance.store = {};
    instance.store.id = map[body.username];
    return true;
  })
  .useStore(
    jwt.Sign.fromStore(
      ["id"],
      process.env.JWTKEY || "secret",
      (token, instance) => {
        return {
          code: 200,
          data: { token, id: instance.store.id },
          message: "Successful",
        };
      },
      (e) => {
        return { code: 403, message: "Invalid request", stack: e };
      },
    ),
  );
