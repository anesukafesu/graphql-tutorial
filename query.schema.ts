import {
  GraphQLSchema,
  GraphQLObjectType,
  GraphQLString,
  GraphQLList,
  GraphQLInt,
  GraphQLNonNull,
} from "graphql";
import { books } from "./data";
import { authors } from "./data";

export const BookType = new GraphQLObjectType({
  name: "Book",
  description: "Represents a book written by an author.",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLInt) },
    name: { type: GraphQLNonNull(GraphQLString) },
    authorId: { type: GraphQLNonNull(GraphQLInt) },
    author: {
      type: AuthorType,
      resolve: (book) => {
        return authors.find((author) => author.id === book.authorId);
      },
    },
  }),
});

export const AuthorType: GraphQLObjectType = new GraphQLObjectType({
  name: "Author",
  description: "Represents an author.",
  fields: () => ({
    id: { type: GraphQLNonNull(GraphQLInt) },
    name: { type: GraphQLNonNull(GraphQLString) },
    books: {
      type: new GraphQLList(BookType),
      resolve: (author) => {
        return books.filter((book) => book.authorId === author.id);
      },
    },
  }),
});

export const RootQueryType = new GraphQLObjectType({
  name: "Query",
  description: "The root query.",
  fields: () => ({
    book: {
      type: BookType,
      description: "A single book.",
      args: {
        id: { type: GraphQLNonNull(GraphQLInt) },
      },
      resolve: (_, args) => {
        return books.find((book) => book.id === args.id);
      },
    },
    books: {
      type: new GraphQLList(BookType),
      description: "List of all books in the database.",
      resolve: () => books,
    },
    author: {
      type: AuthorType,
      description: "A single author.",
      args: {
        id: { type: GraphQLNonNull(GraphQLInt) },
      },
      resolve: (_, args) => {
        return authors.find((author) => author.id === args.id);
      },
    },
    authors: {
      type: new GraphQLList(AuthorType),
      description: "List of all authors in the database.",
      resolve: () => authors,
    },
  }),
});
