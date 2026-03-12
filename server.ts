import express from "express";
import { createHandler } from "graphql-http/lib/use/http";
import { GraphQLSchema } from "graphql";
import { RootQueryType } from "./query.schema";
import { RootMutationType } from "./mutation.schema";

export const schema = new GraphQLSchema({
  query: RootQueryType,
  mutation: RootMutationType,
});

const app = express();
app.use("/graphql", createHandler({ schema }));
app.listen(5000, () => {
  console.log("Server is listening on Port 5000.");
});
